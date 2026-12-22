import { Hero } from "@/components/home/Hero";
import { HighlightCard, type Highlight } from "@/components/home/HighlightCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { site } from "@/config/site";

const highlights: Highlight[] = [
  {
    href: "/about",
    title: "About the Academy",
    text: "Who we are, how we train, and the coach behind every session.",
    cta: "Meet the coach",
    icon: "users",
    image: images.aboutAcademy,
  },
  {
    href: "/batches",
    title: "Batches & Fees",
    text: "Training timings, age groups and fees, all in one place.",
    cta: "See batches",
    icon: "clock",
    image: images.batches,
  },
  {
    href: "/gallery",
    title: "Gallery & Achievements",
    text: "Photos from training and matches, and the results our players earn.",
    cta: "View gallery",
    icon: "trophy",
    image: images.gallery,
  },
  {
    href: "/updates",
    title: "Coach's Tips & News",
    text: "Training tips from the coach, plus announcements about batches and events.",
    cta: "Read updates",
    icon: "megaphone",
    image: images.updates,
  },
  {
    href: "/register",
    title: "Register",
    text: "Sign up a new player: choose a batch and share a few details.",
    cta: "Register now",
    icon: "clipboard",
    image: images.register,
  },
  {
    href: "/contact",
    title: "Contact",
    text: "Call, WhatsApp or send a message, and find the training ground on the map.",
    cta: "Get in touch",
    icon: "phone",
    image: images.contact,
  },
];

const steps = [
  { title: "Pick a batch", text: "Check timings and age groups to find the right fit." },
  { title: "Register", text: "Fill in the player's details, with a parent's consent." },
  { title: "Start training", text: "Come to the ground and take your first raid." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="highlights-title" className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            id="highlights-title"
            eyebrow="Explore the academy"
            title="Everything you need, in one place"
            intro={`From batch timings to the coach's tips: here is what you'll find at ${site.name}.`}
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <li key={item.href}>
                <HighlightCard {...item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="join-title" className="border-y border-white/10 bg-navy-900 py-20 sm:py-24">
        <Container>
          <SectionHeading id="join-title" eyebrow="How to join" title="Three steps to the court" align="center" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal rounded-2xl border border-white/10 bg-navy-950/60 p-6">
                <span className="font-display text-5xl font-bold text-saffron-500/90">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-300">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="cta-title" className="py-20 sm:py-24">
        <Container>
          <div className="reveal relative overflow-hidden rounded-3xl bg-saffron-500 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border-[24px] border-navy-950/10"
            />
            <h2
              id="cta-title"
              className="font-display text-3xl font-bold uppercase tracking-wide text-navy-950 sm:text-5xl"
            >
              Ready for your first raid?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-navy-900">
              Register a player today or get in touch with the academy for any questions.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/register" variant="dark">
                Register Now
              </ButtonLink>
              <ButtonLink href="/contact" variant="outlineDark">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
