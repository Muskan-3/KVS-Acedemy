import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderBlock } from "@/components/ui/PlaceholderBlock";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { isPlaceholder, site } from "@/config/site";
import { batches, feeNotes, whatToBring, type Batch } from "@/content/batches";

export const metadata: Metadata = {
  title: "Batches & Fees",
  description: `Training batches, timings, age groups and fees at ${site.name}, ${site.city}.`,
};

const rows: Array<{ key: keyof Batch; label: string; icon: IconName }> = [
  { key: "ageGroup", label: "Age group", icon: "users" },
  { key: "days", label: "Days", icon: "calendar" },
  { key: "time", label: "Timing", icon: "clock" },
  { key: "fee", label: "Fee", icon: "rupee" },
];

export default function BatchesPage() {
  const hasPlaceholders = batches.some((b) => rows.some((r) => isPlaceholder(b[r.key])));
  return (
    <>
      <PageHeader
        eyebrow="Batches"
        title="Batches, timings & fees"
        intro="Find a batch that fits the player's age and your schedule."
        image={images.batches}
      />

      <section aria-labelledby="batch-list-title" className="py-16 sm:py-20">
        <Container>
          <h2 id="batch-list-title" className="sr-only">
            Training batches
          </h2>
          {hasPlaceholders && (
            <PlaceholderBlock className="mb-10">
              Batch names, age groups, days, timings and fees are still to be confirmed by the academy. Until then,
              please call or message the academy for current details.
            </PlaceholderBlock>
          )}
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch) => (
              <li
                key={batch.id}
                className="reveal flex flex-col rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-6"
              >
                <h3 className="font-display text-2xl font-semibold text-heading">
                  <PlaceholderText value={batch.name} />
                </h3>
                <dl className="mt-5 flex-1 space-y-4">
                  {rows.map((row) => (
                    <div key={row.key} className="flex items-start gap-3">
                      <Icon name={row.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                      <div>
                        <dt className="text-sm text-body">{row.label}</dt>
                        <dd className="font-medium text-heading">
                          <PlaceholderText value={batch[row.key]} />
                        </dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <ButtonLink href="/register" className="mt-6 w-full">
                  Register Now
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="fees-title" className="bg-sand-100 py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeading id="fees-title" eyebrow="Fees" title="About fees" />
            <p className="text-body">
              <PlaceholderText value={feeNotes} />
            </p>
          </div>
          <div className="space-y-6">
            <SectionHeading eyebrow="Be ready" title="What to bring" />
            <ul className="space-y-3">
              {whatToBring.map((item) => (
                <li key={item} className="flex items-start gap-3 text-body">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div
            data-theme="dusk"
            className="reveal flex flex-col items-start gap-6 rounded-3xl bg-jodhpur-700 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-heading sm:text-3xl">Not sure which batch?</h2>
              <p className="mt-2 text-sand-100">Get in touch and the coach will help you choose.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href="/contact" variant="outline">
                Contact Us
              </ButtonLink>
              <ButtonLink href="/register">Register Now</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
