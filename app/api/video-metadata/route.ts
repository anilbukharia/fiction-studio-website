import { NextRequest, NextResponse } from "next/server";
import { formatDurationSeconds, parseVideoUrl } from "@/lib/videoUrl";

// Sliding-window rate limiter per client IP (20 requests / 60 seconds)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const requestLog = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }

  const timestamps = (requestLog.get(ip) || []).filter((t) => t > cutoff);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] || now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    })
    .trim();
}

function extractMetaContent(html: string, key: string): string | null {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']*)["'][^>]*>`,
      "i"
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`,
      "i"
    ),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match && match[1]) {
      const decoded = decodeHtmlEntities(match[1]);
      if (decoded) return decoded;
    }
  }
  return null;
}

function safeHttpsImage(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "https:") return parsed.toString();
    return null;
  } catch {
    return null;
  }
}

function isBlockedInstagramTitle(title: string | null): boolean {
  if (!title) return true;
  const low = title.trim().toLowerCase();
  return (
    !low ||
    low === "instagram" ||
    low.includes("login") ||
    low.includes("log in") ||
    low.includes("page not found") ||
    low.includes("couldn't find this page")
  );
}

async function fetchYouTubeDuration(canonicalUrl: string): Promise<string | null> {
  try {
    const pageRes = await fetch(canonicalUrl, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!pageRes.ok) return null;
    const html = await pageRes.text();
    const match = html.match(/"lengthSeconds":"(\d+)"/);
    if (!match || !match[1]) return null;
    return formatDurationSeconds(Number(match[1]));
  } catch {
    return null;
  }
}

async function fetchInstagramPublicMeta(
  canonicalUrl: string,
  kind: "reel" | "post",
  shortcode: string
) {
  // 1. Optional official Meta Graph oEmbed when server token is configured
  const serverToken = process.env.INSTAGRAM_OEMBED_ACCESS_TOKEN;
  if (serverToken) {
    try {
      const graphRes = await fetch(
        `https://graph.facebook.com/v19.0/instagram_oembed?url=${encodeURIComponent(
          canonicalUrl
        )}&access_token=${encodeURIComponent(serverToken)}`,
        { signal: AbortSignal.timeout(5000) }
      );
      if (graphRes.ok) {
        const data = await graphRes.json();
        const title =
          typeof data.title === "string" && data.title.trim()
            ? data.title.trim()
            : null;
        const author =
          typeof data.author_name === "string" && data.author_name.trim()
            ? data.author_name.trim()
            : null;
        const thumbnail = safeHttpsImage(
          typeof data.thumbnail_url === "string" ? data.thumbnail_url : null
        );
        if (title || author || thumbnail) {
          return {
            ok: true as const,
            title,
            author,
            description: title,
            thumbnail,
            duration: null,
          };
        }
      }
    } catch {
      // fall through to public OG metadata check
    }
  }

  // 2. Public Open Graph metadata only (no login, no cookies, no bypasses)
  let res: Response;
  try {
    res = await fetch(canonicalUrl, {
      redirect: "manual",
      headers: {
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(6000),
    });
  } catch {
    return {
      ok: false as const,
      error:
        "Could not reach Instagram right now. Please enter the title, thumbnail, and details manually.",
    };
  }

  // Redirects to login / challenge / non-200 indicate restricted access
  if (res.status >= 300 && res.status < 400) {
    return {
      ok: false as const,
      error:
        "Instagram restricted automatic metadata access (login or region gate). Please add the project details manually.",
    };
  }

  if (!res.ok) {
    return {
      ok: false as const,
      error:
        res.status === 404
          ? "This Instagram Reel/Post appears unavailable or private. Please check the link or enter details manually."
          : `Instagram blocked automatic metadata access (HTTP ${res.status}). Please enter the project details manually.`,
    };
  }

  const html = await res.text();
  if (
    html.includes('action="/accounts/login/') ||
    html.includes("checkpoint_required")
  ) {
    return {
      ok: false as const,
      error:
        "Instagram requires login to view this content. Automatic fetching is unavailable — please enter details manually.",
    };
  }

  const ogTitle = extractMetaContent(html, "og:title");
  const ogDescription =
    extractMetaContent(html, "og:description") ||
    extractMetaContent(html, "description");
  const ogImage = safeHttpsImage(extractMetaContent(html, "og:image"));

  if (isBlockedInstagramTitle(ogTitle) && !ogDescription && !ogImage) {
    return {
      ok: false as const,
      error:
        "Instagram did not expose public metadata for this link (private account or restricted preview). Please enter title, thumbnail, and details manually.",
    };
  }

  // Extract genuine username/caption only when present in public OG tags
  let author: string | null = null;
  let title: string | null = !isBlockedInstagramTitle(ogTitle) ? ogTitle : null;

  if (title) {
    const onIgMatch = title.match(/^(.+?)\s+on Instagram:\s*["“]?(.+?)["”]?$/i);
    if (onIgMatch) {
      author = onIgMatch[1].trim();
      title = onIgMatch[2].trim().slice(0, 140);
    }
  }

  if (!author && ogDescription) {
    const userMatch = ogDescription.match(/-\s*([A-Za-z0-9._]{2,30})\s+on\s+/i);
    if (userMatch) author = `@${userMatch[1]}`;
  }

  // Never claim success if zero meaningful public metadata exists
  if (!title && !ogImage && !ogDescription) {
    return {
      ok: false as const,
      error: `Instagram restricted metadata for ${kind} "${shortcode}". Please enter the details manually.`,
    };
  }

  return {
    ok: true as const,
    title,
    author,
    description: ogDescription,
    thumbnail: ogImage,
    duration: null,
  };
}

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const rawUrl = request.nextUrl.searchParams.get("url") || "";
  const parsed = parseVideoUrl(rawUrl);

  if (!parsed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unsupported URL. Paste a valid YouTube (watch, youtu.be, Shorts, embed) or Instagram (Reel or Post) link.",
      },
      { status: 400 }
    );
  }

  if (parsed.platform === "youtube") {
    const fallbackThumb = `https://i.ytimg.com/vi/${parsed.id}/hqdefault.jpg`;
    try {
      const [oembedRes, duration] = await Promise.all([
        fetch(
          `https://www.youtube.com/oembed?url=${encodeURIComponent(
            parsed.canonicalUrl
          )}&format=json`,
          { signal: AbortSignal.timeout(5000), next: { revalidate: 3600 } }
        ),
        fetchYouTubeDuration(parsed.canonicalUrl),
      ]);

      if (!oembedRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            platform: "youtube",
            platformLabel: parsed.label,
            canonicalUrl: parsed.canonicalUrl,
            error:
              "This YouTube video is unavailable, private, or embedding is disabled.",
          },
          { status: 422 }
        );
      }

      const data = await oembedRes.json();
      const title = typeof data.title === "string" ? data.title : null;
      const author =
        typeof data.author_name === "string" ? data.author_name : null;
      const thumbnail =
        safeHttpsImage(
          typeof data.thumbnail_url === "string" ? data.thumbnail_url : null
        ) || fallbackThumb;

      return NextResponse.json({
        ok: true,
        metadataAvailable: true,
        platform: "youtube",
        kind: parsed.kind,
        platformLabel: parsed.label,
        videoId: parsed.id,
        canonicalUrl: parsed.canonicalUrl,
        youtubeUrl: parsed.canonicalUrl,
        title,
        author,
        description:
          title && author
            ? `Watch "${title}" by ${author} on ${parsed.label}.`
            : title,
        thumbnail,
        duration,
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          platform: "youtube",
          platformLabel: parsed.label,
          canonicalUrl: parsed.canonicalUrl,
          error: "Could not reach YouTube right now. Please try again.",
        },
        { status: 502 }
      );
    }
  }

  // Instagram
  const igMeta = await fetchInstagramPublicMeta(
    parsed.canonicalUrl,
    parsed.kind === "post" ? "post" : "reel",
    parsed.id
  );

  if (!igMeta.ok) {
    return NextResponse.json(
      {
        ok: false,
        metadataAvailable: false,
        platform: "instagram",
        kind: parsed.kind,
        platformLabel: parsed.label,
        videoId: parsed.id,
        canonicalUrl: parsed.canonicalUrl,
        error: igMeta.error,
      },
      { status: 422 }
    );
  }

  return NextResponse.json({
    ok: true,
    metadataAvailable: true,
    platform: "instagram",
    kind: parsed.kind,
    platformLabel: parsed.label,
    videoId: parsed.id,
    canonicalUrl: parsed.canonicalUrl,
    youtubeUrl: parsed.canonicalUrl,
    title: igMeta.title,
    author: igMeta.author,
    description: igMeta.description,
    thumbnail: igMeta.thumbnail,
    duration: igMeta.duration,
  });
}
