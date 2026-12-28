export interface InquiryReplyLink {
  kind: "email" | "whatsapp";
  href: string;
  label: string;
}

/**
 * Safely builds a Reply action link from an inquiry's contact field.
 * - Valid email -> mailto: link (never falls back to studio WhatsApp).
 * - Valid Indian mobile (10 digits, 0-prefixed 11 digits, or 91-prefixed 12 digits)
 *   -> normalized https://wa.me/91XXXXXXXXXX without double 91 prefix.
 * - Valid international phone (+countrycode or 11-15 digits) -> https://wa.me/<digits>.
 * - Anything else -> null (no misleading link).
 */
export function buildInquiryReplyLink(
  contact?: string | null,
  subject?: string | null
): InquiryReplyLink | null {
  if (!contact) return null;
  const trimmed = contact.trim();
  if (!trimmed) return null;

  // 1. Email address detection
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(trimmed)) {
    const cleanSubject = subject?.trim();
    const href = cleanSubject
      ? `mailto:${trimmed}?subject=${encodeURIComponent(`Re: ${cleanSubject}`)}`
      : `mailto:${trimmed}`;
    return { kind: "email", href, label: "Email" };
  }

  // 2. Phone number normalization (reject strings with letters or mixed junk)
  const compact = trimmed.replace(/[\s\-().]/g, "");
  if (!/^\+?\d+$/.test(compact)) {
    return null;
  }

  const hasPlus = compact.startsWith("+");
  const digits = hasPlus ? compact.slice(1) : compact;

  if (hasPlus) {
    // Explicit international format (+<country><number>, ITU-T E.164 up to 15 digits)
    if (digits.length >= 8 && digits.length <= 15) {
      return {
        kind: "whatsapp",
        href: `https://wa.me/${digits}`,
        label: "WhatsApp",
      };
    }
    return null;
  }

  // Standard 10-digit Indian mobile number
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return {
      kind: "whatsapp",
      href: `https://wa.me/91${digits}`,
      label: "WhatsApp",
    };
  }

  // Indian mobile already prefixed with 91 (avoid double +91)
  if (digits.length === 12 && /^91[6-9]/.test(digits)) {
    return {
      kind: "whatsapp",
      href: `https://wa.me/${digits}`,
      label: "WhatsApp",
    };
  }

  // Indian mobile with leading trunk 0
  if (digits.length === 11 && /^0[6-9]/.test(digits)) {
    return {
      kind: "whatsapp",
      href: `https://wa.me/91${digits.slice(1)}`,
      label: "WhatsApp",
    };
  }

  // Other international numbers without '+' (11-15 digits)
  if (digits.length >= 11 && digits.length <= 15) {
    return {
      kind: "whatsapp",
      href: `https://wa.me/${digits}`,
      label: "WhatsApp",
    };
  }

  return null;
}
