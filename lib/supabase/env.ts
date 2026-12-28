function normalizeSupabaseUrl(raw: string): string {
  const cleaned = raw.trim().replace(/^["']|["']$/g, "");
  if (!cleaned) return "";
  try {
    const parsed = new URL(cleaned);
    // Always use the clean project origin (strips any accidental /rest/v1/ or trailing path)
    return parsed.origin;
  } catch {
    return cleaned.replace(/\/+$/, "");
  }
}

export function getSupabaseConfig() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const rawKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    "";

  const url = normalizeSupabaseUrl(rawUrl);
  const anonKey = rawKey.trim().replace(/^["']|["']$/g, "");

  const isConfigured =
    Boolean(url) &&
    Boolean(anonKey) &&
    url.startsWith("https://") &&
    !url.includes("YOUR_PROJECT_REF") &&
    !anonKey.includes("YOUR_SUPABASE_ANON_KEY") &&
    !anonKey.includes("YOUR_KEY");

  return { url, anonKey, isConfigured };
}

export const SUPABASE_MEDIA_BUCKET = "fiction-media";
export const SUPABASE_CONTENT_ROW_ID = "primary";
