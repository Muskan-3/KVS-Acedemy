import Link from "next/link";
import type { SiteImage } from "@/config/images";
import { JharokhaFrame } from "../decor/JharokhaFrame";
import { Icon, type IconName } from "../ui/Icon";
import { Photo } from "../ui/Photo";

export type Highlight = {
  href: string;
  title: string;
  text: string;
  cta: string;
  icon: IconName;
  image?: SiteImage;
};

export function HighlightCard({ href, title, text, cta, icon, image }: Highlight) {
  return (
    <Link
      href={href}
      className="reveal group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 transition duration-300 hover:-translate-y-0.5 hover:border-saffron-500 hover:shadow-lg hover:shadow-sand-300/50"
    >
      <div className="relative">
        <JharokhaFrame>
          {image?.src ? (
            <Photo
              image={image}
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              className="transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="bandhani absolute! inset-0 grid place-items-center bg-sand-50 text-jodhpur-600">
              <Icon name={icon} className="size-20" />
            </div>
          )}
        </JharokhaFrame>
        <span className="absolute -bottom-5 left-5 grid size-11 place-items-center rounded-full border-4 border-sand-50 bg-saffron-500 text-dusk-900">
          <Icon name={icon} className="size-6" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-8">
        <h3 className="font-display text-xl font-semibold text-heading">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-body">{text}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-accent">
          {cta}
          <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
