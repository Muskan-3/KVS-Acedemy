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

  contactPerson: "Surendra Singh Bhati",
  phone: "+91 82908 44092",
  whatsapp: "+91 82908 44092",
  email: "kvsacademyofficial@gmail.com",
  address: "Tulsi Chorah, Digadi, Jodhpur 342015",
  /** When the academy answers enquiries. These are not training timings. */
  hours: "8 AM to 5 PM",

  /** `photo` is the coach's key in images.coaches, in src/config/images.ts. */
  coaches: [
    {
      name: "Surendra Singh",
      photo: "surendraSingh",
      qualification: "M.P.Ed, B.P.Ed, NIS qualified",
      experience: "5 years",
      specialization: "Chain Hold, Bonus, Hand Touch, Toe Touch",
    },
    {
      name: "Rajendra Bhakar",
      photo: "rajendraBhakar",
      qualification: "10+ National Games experience",
      experience: "2 years",
      specialization: "Ankle Hold, Back Hold, Running Kick, Double Thigh",
    },
  ],

  /** The academy's own Google Maps link, and the name of the place it opens (used for the map on the Contact page). */
  mapUrl: "https://maps.app.goo.gl/Le3xqyA9wAM9GmoA7",
  mapQuery: "Kvs kabaddi academy, Siriyade Gaon, Rajasthan 342015",
} as const;

/** Shown in the privacy note on the Register page, which also covers the chat. */
export const retentionPeriod = "[Time period, to be decided by the academy]";

/** Set to true once Google sign-in works, to show the chat in the menus and the privacy note. */
export const showChat: boolean = false;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/batches", label: "Batches" },
  { href: "/gallery", label: "Gallery" },
  { href: "/updates", label: "Tips & News" },
  { href: "/contact", label: "Contact" },
  ...(showChat ? [{ href: "/chat", label: "Chat" }] : []),
];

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
