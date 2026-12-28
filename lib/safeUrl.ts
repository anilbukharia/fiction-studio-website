/**
 * Sanitizes external or editable URLs before placing them in anchor `href` attributes.
 * Allows http:, https:, mailto:, tel:, and relative/hash paths.
 * Rejects javascript:, data:, vbscript:, and all other unsafe schemes.
 */
export function safeHref(raw?: string | null, fallback = "#"): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;

  // Allow safe relative paths and in-page anchors (block protocol-relative //evil.com)
  if ((trimmed.startsWith("/") && !trimmed.startsWith("//")) || trimmed.startsWith("#")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:" ||
      parsed.protocol === "tel:"
    ) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}
