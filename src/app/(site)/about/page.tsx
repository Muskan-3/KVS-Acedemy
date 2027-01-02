import type { Metadata } from "next";
import { JharokhaFrame } from "@/components/decor/JharokhaFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { PlaceholderBlock } from "@/components/ui/PlaceholderBlock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.city}, and its coaches.`,
};

const focusAreas: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "users", title: "Fitness & agility", text: "Strength, speed, stamina and flexibility for a full match." },
  { icon: "arrowRight", title: "Raiding", text: "Footwork, the cant, touches and escapes from the defence." },
  { icon: "check", title: "Defence & tackling", text: "Chain work, holds and safe tackling technique." },
  { icon: "trophy", title: "Match play", text: "Rules, team strategy and practice matches." },
];

const coachRows = [
  { key: "qualification", label: "Qualification" },
  { key: "experience", label: "Experience" },
  { key: "specialization", label: "Specialization" },
] as const;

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
            <p className="text-lg leading-relaxed text-body">
              {site.name} coaches kabaddi in {site.city}. Players learn the skills of the game step by step, from basic
              fitness and footwork to raiding, defending and playing full matches as a team.
            </p>
            <PlaceholderBlock>
              Add the academy&apos;s story here: when and why it started, where the team trains, and what makes it
              different.
            </PlaceholderBlock>
          </div>
          <JharokhaFrame portrait className="reveal mx-auto w-full max-w-md rounded-2xl">
            <Photo image={images.aboutAcademy} sizes="(min-width: 480px) 448px, 100vw" />
          </JharokhaFrame>
        </Container>
      </section>

      <section aria-labelledby="focus-title" className="bg-sand-100 py-16 sm:py-20">
        <Container>
          <SectionHeading id="focus-title" eyebrow="Training" title="What players learn" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((item) => (
              <li key={item.title} className="reveal lift rounded-2xl border border-sand-300/70 bg-sand-50 p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-saffron-500 text-dusk-900">
                  <Icon name={item.icon} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-heading">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="coach" aria-labelledby="coach-title" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading id="coach-title" eyebrow="Our coaches" title="Meet the coaches" />
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {site.coaches.map((coach) => (
              <li
                key={coach.name}
                className="reveal lift flex flex-col gap-6 rounded-2xl border border-sand-300/70 bg-white/70 p-6 shadow-sm shadow-sand-300/40 sm:flex-row"
              >
                <JharokhaFrame portrait className="mx-auto w-full max-w-56 shrink-0 self-start rounded-xl sm:mx-0 sm:w-48">
                  <Photo image={images.coaches[coach.photo]} sizes="224px" />
                </JharokhaFrame>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-semibold text-heading">{coach.name}</h3>
                  <dl className="mt-4 space-y-3">
                    {coachRows.map((row) => (
                      <div key={row.key}>
                        <dt className="text-sm text-body">{row.label}</dt>
                        <dd className="font-medium text-heading">{coach[row.key]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          <PlaceholderBlock className="mt-6">
            Add a short message from the coaches to players and parents.
          </PlaceholderBlock>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div
            data-theme="dusk"
            className="reveal flex flex-col items-start gap-6 rounded-3xl bg-jodhpur-700 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-heading sm:text-3xl">Want to train with us?</h2>
              <p className="mt-2 text-sand-100">Ask us about batches, or register a player.</p>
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
