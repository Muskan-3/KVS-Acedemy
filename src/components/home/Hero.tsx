import { images } from "@/config/images";
import { site } from "@/config/site";
import { Greeting } from "../decor/Greeting";
import { ButtonLink } from "../ui/ButtonLink";
import { Container } from "../ui/Container";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";
import { PhotoCredit } from "../ui/PhotoCredit";

const stagger = (step: number) => ({ animationDelay: `${step * 90}ms` });

/**
 * Phones and tablets: photo on top, text below on solid indigo. Desktop: text
 * over the lower left of a full-width photo. The height follows the screen
 * width (42vw) so the players' faces always stay above the text; check the
 * framing again if the photo changes.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-theme="dusk"
      className="relative isolate overflow-hidden bg-dusk-900 lg:flex lg:min-h-[max(33.75rem,42vw)] lg:items-end"
    >
      <div className="relative aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        <Photo image={images.hero} sizes="100vw" eager className="object-[45%_center] lg:object-[50%_75%]" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-dusk-900 to-transparent lg:h-[27rem] lg:from-dusk-900/95 lg:via-dusk-900/80 lg:via-[68%]" />
      </div>

      <Container className="relative pb-9 pt-3 [--body:var(--color-sand-100)] lg:pb-10 lg:pt-0">
        <Greeting
          phrase="खम्मा घणी"
          meaning="Khamma ghani: warm greetings"
          className="animate-fade-up [&>span:first-child]:text-2xl [&>span:first-child]:text-saffron-300"
          style={stagger(0)}
        />
        <h1
          id="hero-title"
          className="mt-1 animate-fade-up whitespace-nowrap font-display text-[min(3rem,12.5vw)] font-bold uppercase leading-tight tracking-tight text-heading sm:text-6xl sm:leading-tight xl:text-7xl xl:leading-tight"
          style={stagger(1)}
        >
          Train. Raid. <span className="text-saffron-400">Win.</span>
        </h1>
        <p className="mt-2 max-w-lg animate-fade-up text-lg leading-relaxed text-body" style={stagger(2)}>
          Kabaddi coaching in {site.city} for beginners and young players: fitness, raiding, defence and match play.
        </p>
        <div className="mt-5 flex animate-fade-up flex-col gap-3 sm:flex-row" style={stagger(3)}>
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
          className="absolute right-3 top-2 rounded bg-dusk-900/80 px-2 py-0.5 text-[11px] text-white lg:bottom-2 lg:top-auto"
        />
      )}
    </section>
  );
}
