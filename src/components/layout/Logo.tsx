import Link from "next/link";
import { site } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name}, ${site.city}: home`}>
      <span className="grid size-10 place-items-center rounded-lg bg-saffron-500 font-display text-lg font-bold text-navy-950">
        {site.shortName}
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold uppercase tracking-wide text-white">
          Kabaddi Academy
        </span>
        <span className="block text-xs uppercase tracking-[0.2em] text-saffron-300">{site.city}</span>
      </span>
    </Link>
  );
}
