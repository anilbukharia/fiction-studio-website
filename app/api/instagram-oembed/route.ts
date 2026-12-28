import { NextRequest, NextResponse } from "next/server";
import { parseVideoUrl } from "@/lib/videoUrl";

// Simple sliding-window rate limiter per client IP (30 requests / 60 seconds)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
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

function extractSafePermalink(html: string, fallbackUrl: string): string {
  const match = html.match(/data-instgrm-permalink=["']([^"']+)["']/i);
  if (!match || !match[1]) return fallbackUrl;
  const decoded = match[1].replace(/&amp;/g, "&");
  try {
    const parsed = new URL(decoded);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === "https:" &&
      (host === "instagram.com" || host === "www.instagram.com")
    ) {
      return parsed.toString();
    }
  } catch {
    // fall through
  }
  return fallbackUrl;
}

function extractEmbedVersion(html: string): string {
  const match = html.match(/data-instgrm-version=["'](\d{1,4})["']/i);
  return match?.[1] || "14";
}

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const rawUrl = request.nextUrl.searchParams.get("url") || "";
  const parsed = parseVideoUrl(rawUrl);

  if (!parsed || parsed.platform !== "instagram") {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid public Instagram Reel or Post URL." },
      { status: 400 }
    );
  }

  const endpoint = `https://graph.facebook.com/v27.0/instagram_oembed?url=${encodeURIComponent(
    parsed.canonicalUrl
  )}&omitscript=true`;

  try {
    const headers: HeadersInit = { Accept: "application/json" };
    // Optional: include server-side token if configured (works tokenless on v27.0 for public media)
    if (process.env.INSTAGRAM_OEMBED_ACCESS_TOKEN) {
      headers.Authorization = `Bearer ${process.env.INSTAGRAM_OEMBED_ACCESS_TOKEN}`;
    }

    const res = await fetch(endpoint, {
      headers,
      signal: AbortSignal.timeout(7000),
      next: { revalidate: 3600 },
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || !data || typeof data.html !== "string") {
      const errorMsg =
        data?.error?.error_user_msg ||
        data?.error?.message ||
        "Instagram embedding is unavailable for this post or Reel.";
      return NextResponse.json(
        {
          ok: false,
          platform: "instagram",
          kind: parsed.kind,
          platformLabel: parsed.label,
          canonicalUrl: parsed.canonicalUrl,
          error: errorMsg,
        },
        { status: 422 }
      );
    }

    const rawHtml = data.html as string;
    if (!/class=["'][^"']*instagram-media/i.test(rawHtml)) {
      return NextResponse.json(
        {
          ok: false,
          platform: "instagram",
          kind: parsed.kind,
          platformLabel: parsed.label,
          canonicalUrl: parsed.canonicalUrl,
          error: "Instagram did not return a valid embed player for this link.",
        },
        { status: 422 }
      );
    }

    // Extract validated blockquote attributes only (prevents raw script/HTML injection on client)
    const permalink = extractSafePermalink(rawHtml, parsed.canonicalUrl);
    const version = extractEmbedVersion(rawHtml);
    const captioned = /data-instgrm-captioned/i.test(rawHtml);
    const sanitizedHtml = rawHtml.replace(/<script[\s\S]*?<\/script>/gi, "");

    return NextResponse.json({
      ok: true,
      platform: "instagram",
      kind: parsed.kind,
      platformLabel: parsed.label,
      canonicalUrl: parsed.canonicalUrl,
      permalink,
      version,
      captioned,
      width: typeof data.width === "number" ? data.width : 658,
      html: sanitizedHtml,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        platform: "instagram",
        kind: parsed.kind,
        platformLabel: parsed.label,
        canonicalUrl: parsed.canonicalUrl,
        error: "Could not reach Instagram's embed service right now.",
      },
      { status: 502 }
    );
  }
}
