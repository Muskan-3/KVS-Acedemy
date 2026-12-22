import { images } from "@/config/images";
import { site } from "@/config/site";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";
import { PhotoCredit } from "../ui/PhotoCredit";

const stagger = (step: number) => ({ animationDelay: `${step * 120}ms` });

/** Phones: photo on top, text below. Tablet and up: text over a full-bleed photo. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:-z-10 md:aspect-auto">
        <Photo image={images.hero} sizes="100vw" eager className="object-[60%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/10 to-transparent md:bg-gradient-to-r md:from-navy-950 md:via-navy-950/80 md:to-navy-950/10" />
      </div>

      <Container className="relative -mt-14 pb-16 md:mt-0 md:flex md:min-h-[640px] md:flex-col md:justify-center md:py-24 lg:min-h-[720px]">
        <p
          className="mb-4 inline-flex w-fit animate-fade-up items-center gap-2 rounded-full border border-saffron-400/40 bg-navy-950/70 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-saffron-300 sm:text-sm"
          style={stagger(0)}
        >
          {site.name} · {site.city}
        </p>
        <h1
          id="hero-title"
          className="animate-fade-up font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
          style={stagger(1)}
        >
          Train. Raid.
          <br />
          <span className="text-saffron-500">Win.</span>
        </h1>
        <p
          className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-200 sm:text-xl"
          style={stagger(2)}
        >
          Kabaddi coaching in {site.city} for beginners and young players: fitness, raiding, defence and match
          practice, with batches for different age groups.
        </p>
        <div className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row" style={stagger(3)}>
          <ButtonLink href="/register">
            Register Now <Icon name="arrowRight" className="size-5" />
          </ButtonLink>
          <ButtonLink href="/batches" variant="outline">
            View Batches
          </ButtonLink>
        </div>
      </Container>

      {images.hero.credit && (
        <PhotoCredit
          credit={images.hero.credit}
          className="absolute bottom-2 right-3 rounded bg-navy-950/60 px-2 py-0.5 text-[11px] text-slate-300"
        />
      )}
    </section>
  );
}
