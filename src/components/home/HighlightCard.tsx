import Link from "next/link";
import type { SiteImage } from "@/config/images";
import { Icon, type IconName } from "../ui/Icon";
import { Photo } from "../ui/Photo";

export type Highlight = {
  href: string;
  title: string;
  text: string;
  cta: string;
  icon: IconName;
  image: SiteImage;
};

export function HighlightCard({ href, title, text, cta, icon, image }: Highlight) {
  return (
    <Link
      href={href}
      className="reveal group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900 transition duration-300 hover:-translate-y-1 hover:border-saffron-400/60 hover:shadow-xl hover:shadow-black/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo
          image={image}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent" />
        <span className="absolute bottom-3 left-4 grid size-11 place-items-center rounded-xl bg-saffron-500 text-navy-950">
          <Icon name={icon} className="size-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pt-4">
        <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-slate-300">{text}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-saffron-400 group-hover:text-saffron-300">
          {cta}
          <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
