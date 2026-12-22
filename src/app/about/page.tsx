import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { PlaceholderBlock } from "@/components/ui/PlaceholderBlock";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.city}, and its head coach.`,
};

const focusAreas: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "users", title: "Fitness & agility", text: "Strength, speed, stamina and flexibility for a full match." },
  { icon: "arrowRight", title: "Raiding", text: "Footwork, the cant, touches and escapes from the defence." },
  { icon: "check", title: "Defence & tackling", text: "Chain work, holds and safe tackling technique." },
  { icon: "trophy", title: "Match play", text: "Rules, team strategy and practice matches." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={`About ${site.name}`}
        intro={`A kabaddi academy in ${site.city}, ${site.state}, for young players and beginners.`}
        image={images.aboutHeader}
      />

      <section aria-labelledby="story-title" className="py-16 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeading id="story-title" eyebrow="Our academy" title="Who we are" />
            <p className="text-lg leading-relaxed text-slate-300">
              {site.name} coaches kabaddi in {site.city}. Players learn the skills of the game step by step, from
              basic fitness and footwork to raiding, defending and playing full matches as a team.
            </p>
            <PlaceholderBlock>
              Add the academy&apos;s story here: when and why it started, where the team trains, and what makes it
              different.
            </PlaceholderBlock>
          </div>
          <figure className="reveal">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
              <Photo image={images.aboutAcademy} sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
            {images.aboutAcademy.credit && <PhotoCredit credit={images.aboutAcademy.credit} className="mt-2" />}
          </figure>
        </Container>
      </section>

      <section aria-labelledby="focus-title" className="border-y border-white/10 bg-navy-900 py-16 sm:py-20">
        <Container>
          <SectionHeading id="focus-title" eyebrow="Training" title="What players learn" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((item) => (
              <li key={item.title} className="reveal rounded-2xl border border-white/10 bg-navy-950/60 p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-300">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="coach" aria-labelledby="coach-title" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-white/10">
            <Photo image={images.coach} sizes="(min-width: 768px) 380px, 90vw" />
          </div>
          <div className="space-y-6">
            <SectionHeading id="coach-title" eyebrow="Head coach" title="Meet the coach" />
            <p className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
              <PlaceholderText value={site.coachName} />
            </p>
            <PlaceholderBlock>
              Add the coach&apos;s background: playing career, coaching experience, certifications and how long
              they have been coaching in {site.city}.
            </PlaceholderBlock>
            <PlaceholderBlock>Add a short message from the coach to players and parents.</PlaceholderBlock>
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="reveal flex flex-col items-start gap-6 rounded-3xl border border-white/10 bg-navy-900 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                Want to train with us?
              </h2>
              <p className="mt-2 text-slate-300">Check the batch timings, then register a player.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/batches" variant="outline">
                View Batches
              </ButtonLink>
              <ButtonLink href="/register">Register Now</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
