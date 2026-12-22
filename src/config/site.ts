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
} as const;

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

/** Digits-only phone number for tel: and wa.me links, or null while it is a placeholder. */
export function dialable(value: string): string | null {
  if (isPlaceholder(value)) return null;
  const digits = value.replace(/[^\d+]/g, "");
  return digits.length >= 10 ? digits : null;
}
