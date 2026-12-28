import { NextRequest, NextResponse } from "next/server";
import { formatDurationSeconds, parseVideoUrl } from "@/lib/videoUrl";

// Simple sliding-window rate limiter per client IP (20 requests / 60 seconds)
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

  const url = request.nextUrl.searchParams.get("url") || "";
  const parsed = parseVideoUrl(url);

  if (!parsed || parsed.platform !== "youtube") {
    return NextResponse.json(
      { error: "Please paste a valid YouTube video or Shorts URL." },
      { status: 400 }
    );
  }

  const { id: videoId, canonicalUrl } = parsed;
  const fallbackThumb = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  try {
    const [oembedRes, duration] = await Promise.all([
      fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`,
        { signal: AbortSignal.timeout(5000), next: { revalidate: 3600 } }
      ),
      fetchYouTubeDuration(canonicalUrl),
    ]);

    if (oembedRes.ok) {
      const data = await oembedRes.json();
      return NextResponse.json({
        videoId,
        youtubeUrl: canonicalUrl,
        title: typeof data.title === "string" ? data.title : "YouTube Video",
        author:
          typeof data.author_name === "string"
            ? data.author_name
            : "Fiction VFX Studio",
        thumbnail:
          typeof data.thumbnail_url === "string"
            ? data.thumbnail_url
            : fallbackThumb,
        duration,
      });
    }

    if (oembedRes.status === 401 || oembedRes.status === 403 || oembedRes.status === 404) {
      return NextResponse.json(
        { error: "This YouTube video is unavailable, private, or embedding is disabled." },
        { status: 422 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Could not reach YouTube right now. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json(
    { error: "YouTube metadata could not be fetched for this link." },
    { status: 502 }
  );
}
