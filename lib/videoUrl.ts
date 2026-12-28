export type VideoPlatform = "youtube" | "instagram";

export interface ParsedVideoUrl {
  platform: VideoPlatform;
  kind: "video" | "shorts" | "embed" | "live" | "reel" | "post";
  id: string;
  canonicalUrl: string;
  label: string;
}

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtu.be",
]);

const INSTAGRAM_HOSTS = new Set([
  "instagram.com",
  "www.instagram.com",
  "m.instagram.com",
]);

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const INSTAGRAM_CODE_RE = /^[A-Za-z0-9_-]{5,32}$/;

/**
 * Strictly validates and classifies supported YouTube and Instagram URLs.
 * Rejects non-HTTP(S) schemes, overly long inputs, and unsupported domains.
 */
export function parseVideoUrl(raw?: string | null): ParsedVideoUrl | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  const segments = parsed.pathname.split("/").filter(Boolean);

  // YouTube
  if (YOUTUBE_HOSTS.has(host)) {
    if (host === "youtu.be" || host === "www.youtu.be") {
      const id = segments[0] || "";
      if (YOUTUBE_ID_RE.test(id)) {
        return {
          platform: "youtube",
          kind: "video",
          id,
          canonicalUrl: `https://www.youtube.com/watch?v=${id}`,
          label: "YouTube",
        };
      }
      return null;
    }

    if (segments[0] === "watch") {
      const v = parsed.searchParams.get("v") || "";
      if (YOUTUBE_ID_RE.test(v)) {
        return {
          platform: "youtube",
          kind: "video",
          id: v,
          canonicalUrl: `https://www.youtube.com/watch?v=${v}`,
          label: "YouTube",
        };
      }
      return null;
    }

    if (
      segments[0] === "shorts" ||
      segments[0] === "embed" ||
      segments[0] === "live"
    ) {
      const id = segments[1] || "";
      if (YOUTUBE_ID_RE.test(id)) {
        const kind = segments[0];
        return {
          platform: "youtube",
          kind,
          id,
          canonicalUrl: `https://www.youtube.com/watch?v=${id}`,
          label: kind === "shorts" ? "YouTube Shorts" : "YouTube",
        };
      }
      return null;
    }

    return null;
  }

  // Instagram (Reels and Posts)
  if (INSTAGRAM_HOSTS.has(host)) {
    // Support optional username prefix like /<user>/reel/<code> or /reel/<code>
    if (
      (segments[0] === "reel" || segments[0] === "reels") &&
      INSTAGRAM_CODE_RE.test(segments[1] || "")
    ) {
      const code = segments[1];
      return {
        platform: "instagram",
        kind: "reel",
        id: code,
        canonicalUrl: `https://www.instagram.com/reel/${code}/`,
        label: "Instagram Reel",
      };
    }

    if (segments[0] === "p" && INSTAGRAM_CODE_RE.test(segments[1] || "")) {
      const code = segments[1];
      return {
        platform: "instagram",
        kind: "post",
        id: code,
        canonicalUrl: `https://www.instagram.com/p/${code}/`,
        label: "Instagram Post",
      };
    }

    if (
      segments.length >= 3 &&
      (segments[1] === "reel" || segments[1] === "reels" || segments[1] === "p") &&
      INSTAGRAM_CODE_RE.test(segments[2] || "")
    ) {
      const kind = segments[1] === "p" ? "post" : "reel";
      const code = segments[2];
      return {
        platform: "instagram",
        kind,
        id: code,
        canonicalUrl: `https://www.instagram.com/${kind === "reel" ? "reel" : "p"}/${code}/`,
        label: kind === "reel" ? "Instagram Reel" : "Instagram Post",
      };
    }

    return null;
  }

  return null;
}

/**
 * Formats integer seconds into m:ss or h:mm:ss. Returns null for invalid values.
 */
export function formatDurationSeconds(rawSeconds: number): string | null {
  if (!Number.isFinite(rawSeconds) || rawSeconds <= 0) return null;
  const total = Math.floor(rawSeconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
