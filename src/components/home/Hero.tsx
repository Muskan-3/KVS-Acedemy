import { getImageProps } from "next/image";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { Greeting } from "../decor/Greeting";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";

/** Entrance order: heading, text, buttons, photo. */
const stagger = (step: number) => ({ animationDelay: `${step * 90}ms` });

/**
 * Phones and tablets: photo on top, text below on solid indigo. Desktop: text
 * on the left, photo on the right, so the players' faces are never covered.
 * Without a photo, only the text on indigo is shown.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-theme="dusk"
      className="relative isolate overflow-hidden bg-dusk-900 lg:flex lg:min-h-[max(33.75rem,40vw)] lg:items-center"
    >
      {images.hero.src && (
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:aspect-auto lg:w-[54%]">
          <HeroPhoto />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-dusk-900 to-transparent lg:inset-y-0 lg:right-auto lg:h-auto lg:w-1/4 lg:bg-gradient-to-r" />
        </div>
      )}

      <Container className="relative pb-9 pt-3 [--body:var(--color-sand-100)] lg:py-12">
        <Greeting
          phrase="खम्मा घणी"
          meaning="Khamma ghani: warm greetings"
          className="animate-fade-up [&>span:first-child]:text-2xl [&>span:first-child]:text-saffron-300"
          style={stagger(0)}
        />
        <h1
          id="hero-title"
          className="mt-1 animate-fade-up whitespace-nowrap font-display text-[min(3rem,12.5vw)] font-bold uppercase leading-tight tracking-tight text-heading sm:text-6xl sm:leading-tight"
          style={stagger(0)}
        >
          Train. Raid. <span className="text-saffron-400">Win.</span>
        </h1>
        <p className="mt-2 max-w-lg lg:max-w-md animate-fade-up text-lg leading-relaxed text-body" style={stagger(1)}>
          Kabaddi coaching in {site.city} for beginners and young players: fitness, raiding, defence and match play.
        </p>
        <div className="mt-5 flex animate-fade-up flex-col gap-3 sm:flex-row" style={stagger(2)}>
          <ButtonLink href="/register">
            Register Now <Icon name="arrowRight" className="size-5" />
          </ButtonLink>
          <ButtonLink href="/batches" variant="outline">
            View Batches
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

/** Loads first, at high priority. Smaller screens get the cropped file. */
function HeroPhoto() {
  const { hero, heroSmall } = images;
  if (!hero.src) return null;
  const shared = { alt: hero.alt, fill: true, quality: 65, loading: "eager", fetchPriority: "high" } as const;
  const { props: large } = getImageProps({ ...shared, src: hero.src, sizes: "54vw" });
  const { props: small } = getImageProps({ ...shared, src: heroSmall.src ?? hero.src, sizes: "100vw" });
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={large.srcSet} sizes={large.sizes} />
      <img {...small} alt={hero.alt} className="hero-photo object-cover" style={{ ...small.style, ...stagger(3), objectPosition: hero.position }} />
    </picture>
  );
}
