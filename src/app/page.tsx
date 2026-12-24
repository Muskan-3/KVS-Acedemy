import { LeheriyaDivider } from "@/components/decor/LeheriyaDivider";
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
    cta: "About us",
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
    <div data-theme="sand" className="bg-sand-50">
      <Hero />
      <LeheriyaDivider />

      <section aria-labelledby="highlights-title" className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            id="highlights-title"
            eyebrow="Explore the academy"
            title="Everything you need, in one place"
            intro={`From batch timings to the coach's tips: here is what you'll find at ${site.name}.`}
          />
          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <li key={item.href}>
                <HighlightCard {...item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LeheriyaDivider />
      <section aria-labelledby="join-title" className="bg-sand-100 py-20 sm:py-24">
        <Container>
          <SectionHeading id="join-title" eyebrow="How to join" title="Three steps to the court" align="center" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal rounded-2xl border border-sand-300/70 bg-sand-50 p-7">
                <span className="font-display text-5xl font-semibold text-jodhpur-600">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-heading">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="cta-title" className="pb-12 pt-20 sm:pt-24">
        <Container>
          <div
            data-theme="dusk"
            className="reveal relative overflow-hidden rounded-3xl bg-jodhpur-700 px-6 py-12 text-center sm:px-12 sm:py-16"
          >
            <div aria-hidden="true" className="leheriya pointer-events-none absolute inset-x-0 top-0 h-4" />
            <h2 id="cta-title" className="font-display text-3xl font-semibold text-heading sm:text-5xl">
              Ready for your first raid?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-sand-100">
              Register a player today or get in touch with the academy for any questions.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/register">Register Now</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
