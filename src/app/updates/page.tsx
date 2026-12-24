import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { isPlaceholder, site } from "@/config/site";
import { announcements, tips } from "@/content/updates";

export const metadata: Metadata = {
  title: "Coach's Tips & News",
  description: `Training tips from the coach and announcements from ${site.name}, ${site.city}.`,
};

export default function UpdatesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tips & news"
        title="Coach's tips & announcements"
        intro="Training advice for players, and the latest news from the academy."
        image={images.updates}
      />

      <nav aria-label="On this page" className="border-b border-sand-300/70">
        <Container className="flex gap-2 overflow-x-auto py-3">
          <a
            href="#news"
            className="rounded-full border border-sand-300 bg-white/70 px-4 py-2.5 text-sm text-heading hover:border-accent hover:text-accent"
          >
            Announcements
          </a>
          <a
            href="#tips"
            className="rounded-full border border-sand-300 bg-white/70 px-4 py-2.5 text-sm text-heading hover:border-accent hover:text-accent"
          >
            Coach&apos;s tips
          </a>
        </Container>
      </nav>

      <section id="news" aria-labelledby="news-title" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHeading id="news-title" eyebrow="Announcements" title="Latest news" />
          <ol className="mt-10 space-y-5">
            {announcements.map((item, i) => (
              <li
                key={i}
                className="reveal flex gap-4 rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-5 sm:gap-5 sm:p-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-saffron-500 text-dusk-900">
                  <Icon name="megaphone" />
                </span>
                <div className="min-w-0">
                  {item.date && (
                    <p className="flex items-center gap-1.5 text-sm text-body">
                      <Icon name="calendar" className="size-4" />
                      {isPlaceholder(item.date) ? <PlaceholderText value={item.date} /> : <time>{item.date}</time>}
                    </p>
                  )}
                  <h3 className="mt-1 font-display text-xl font-semibold text-heading">
                    <PlaceholderText value={item.title} />
                  </h3>
                  <p className="mt-2 leading-relaxed text-body">
                    <PlaceholderText value={item.body} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="tips" aria-labelledby="tips-title" className="scroll-mt-24 bg-sand-100 py-16 sm:py-20">
        <Container>
          <SectionHeading
            id="tips-title"
            eyebrow="Coach's corner"
            title="Training tips"
            intro={
              tips.some((t) => t.sample)
                ? "Tips marked “Sample” are general kabaddi advice, waiting for the coach to review or replace them."
                : undefined
            }
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip) => (
              <li key={tip.title} className="reveal flex flex-col rounded-2xl border border-sand-300/70 bg-sand-50 p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-saffron-500/20 text-accent">
                    <Icon name="bulb" />
                  </span>
                  {tip.sample && (
                    <span className="rounded-full border border-dashed border-accent/50 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-accent">
                      Sample
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-heading">{tip.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{tip.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
