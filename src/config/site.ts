/**
 * Academy details shown across the site.
 * Any value written inside [square brackets] is a placeholder: the site shows it
 * with a dashed "placeholder" style and disables call/WhatsApp links until it is
 * replaced with the real value.
 */
export const site = {
  name: "KVS Kabaddi Academy",
  shortName: "KVS",
  city: "Jodhpur",
  state: "Rajasthan",
  tagline: "Train. Raid. Win.",
  description:
    "Kabaddi coaching in Jodhpur for young players and beginners: fitness, raiding, defence and match play.",

  phone: "[Academy phone number]",
  whatsapp: "[WhatsApp number]",
  email: "[Academy email]",
  address: "[Training ground address, Jodhpur]",
  hours: "[Office / enquiry hours]",
  coachName: "[Head coach name]",

  /** What the contact-page map shows. Replace with the exact ground address once known. */
  mapQuery: "Jodhpur, Rajasthan",
} as const;

/** Shown in the privacy note on the Register page. */
export const retentionPeriod = "[Time period, to be decided by the academy]";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/batches", label: "Batches" },
  { href: "/gallery", label: "Gallery" },
  { href: "/updates", label: "Tips & News" },
  { href: "/contact", label: "Contact" },
] as const;

export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

/** Placeholder text without its brackets, e.g. "[Batch 1]" -> "Batch 1". */
export function stripPlaceholder(value: string): string {
  return isPlaceholder(value) ? value.trim().slice(1, -1) : value;
}

/** Digits-only phone number for tel: and wa.me links, or null while it is a placeholder. */
export function dialable(value: string): string | null {
  if (isPlaceholder(value)) return null;
  const digits = value.replace(/[^\d+]/g, "");
  return digits.length >= 10 ? digits : null;
}

export function telHref(value: string): string | null {
  const number = dialable(value);
  return number ? `tel:${number}` : null;
}

export function whatsappHref(value: string): string | null {
  const number = dialable(value)?.replace(/^\+/, "");
  if (!number) return null;
  return `https://wa.me/${number.length === 10 ? `91${number}` : number}`;
}

export function mapEmbedSrc(): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
}

export function mapLinkHref(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
}
