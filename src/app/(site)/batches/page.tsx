import type { Metadata } from "next";
import { JharokhaFrame } from "@/components/decor/JharokhaFrame";
import { KitIllustration } from "@/components/decor/KitIllustration";
import { ButtonLink, buttonClasses } from "@/components/ui/ButtonLink";
import { ContactActions } from "@/components/ui/ContactActions";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { site, telHref, whatsappHref } from "@/config/site";
import { batches, feeNotes, whatToBring, type Batch } from "@/content/batches";

export const metadata: Metadata = {
  title: "Training Batches",
  description: `Training batches at ${site.name}, ${site.city}.`,
};

const rows: Array<{ key: keyof Batch; label: string; icon: IconName }> = [
  { key: "ageGroup", label: "Age group", icon: "users" },
  { key: "days", label: "Days", icon: "calendar" },
  { key: "time", label: "Timing", icon: "clock" },
  { key: "fee", label: "Fee", icon: "rupee" },
];

const joinSteps = [
  { title: "Call or WhatsApp", text: "Ask us about the batches and tell us about the player." },
  { title: "Visit the ground", text: "Come and see us. The map link shows the way." },
  { title: "Register", text: "Fill in the registration form. A parent or guardian must complete it." },
];

export default function BatchesPage() {
  const whatsapp = whatsappHref(site.whatsapp);
  return (
    <>
      <PageHeader
        eyebrow="Batches"
        title="Training batches"
        intro="Talk to us about the right batch for the player."
        image={images.batches}
      />

      <section aria-labelledby="batch-list-title" className="py-16 sm:py-20">
        <Container>
          {batches.length === 0 ? (
            <AskAboutBatches />
          ) : (
            <>
              <SectionHeading id="batch-list-title" eyebrow="Join a batch" title="Choose a batch" />
              <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {batches.map((batch) => (
                  <li
                    key={batch.id}
                    className="reveal lift flex flex-col rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-6"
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
            </>
          )}
        </Container>
      </section>

      <section aria-labelledby="bring-title" className="court-lines bg-sand-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-[2fr_3fr] lg:grid-rows-[auto_1fr]">
            <div className="self-center lg:col-start-2">
              <SectionHeading
                id="bring-title"
                eyebrow="Be ready"
                title="What to bring"
                intro="Four simple things to sort out before training."
              />
            </div>
            <JharokhaFrame
              portrait
              className="reveal mx-auto w-full max-w-xs self-center rounded-2xl lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none"
            >
              <Photo image={images.batchesKit} sizes="(min-width: 1024px) 420px, 320px" />
            </JharokhaFrame>
            <ul className="grid grid-cols-2 gap-3 sm:col-span-2 sm:gap-5 lg:col-span-1 lg:col-start-2">
              {whatToBring.map((item) => (
                <li
                  key={item.title}
                  className="reveal lift rounded-2xl border border-sand-300/70 bg-sand-50 p-4 text-center shadow-sm shadow-sand-300/40 sm:p-6"
                >
                  <KitIllustration name={item.drawing} className="mx-auto w-full max-w-52" />
                  <h3 className="mt-3 text-balance font-display text-lg font-semibold leading-snug text-heading sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-balance text-sm leading-relaxed text-body sm:text-base">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          {feeNotes && (
            <div className="mt-16 space-y-6">
              <SectionHeading eyebrow="Fees" title="About fees" />
              <p className="text-body">{feeNotes}</p>
            </div>
          )}
        </Container>
      </section>

      <section aria-labelledby="join-title" className="court-lines py-16 sm:py-20">
        <Container>
          <div data-theme="dusk" className="reveal bandhani-border rounded-3xl p-4">
            {/* Phones and tablets: text below the photo. Desktop: text over its lower part, below the faces. */}
            <div className="relative overflow-hidden rounded-xl bg-maroon-700">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9]">
                <Photo image={images.batchesBanner} sizes="(min-width: 1152px) 1056px, 100vw" />
                <div className="absolute inset-0 bg-maroon-700/20" />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-maroon-700 to-transparent lg:h-1/2 lg:via-maroon-700/85" />
              </div>
              <div className="flex flex-col gap-6 p-5 pt-2 sm:p-8 sm:pt-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex-row lg:items-end lg:justify-between lg:p-10">
                <div>
                  <h2 id="join-title" className="font-display text-3xl font-semibold text-heading sm:text-4xl">
                    Ready to join?
                  </h2>
                  <p className="mt-2 text-lg text-sand-100">Register a player, or ask us about batches on WhatsApp.</p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/register">Register now</ButtonLink>
                  {whatsapp && (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline")}>
                      <Icon name="chat" className="size-5" /> WhatsApp us
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/** Shown until real batches are added to src/content/batches.ts. */
function AskAboutBatches() {
  const tel = telHref(site.phone);
  return (
    <>
      <div className="reveal overflow-hidden rounded-3xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40">
        <div aria-hidden="true" className="leheriya h-4" />
        <div className="grid lg:grid-cols-[3fr_2fr]">
          <div className="flex flex-col justify-center overflow-hidden p-6 sm:p-10 lg:p-12">
            <SectionHeading
              id="batch-list-title"
              eyebrow="Join a batch"
              title="Ask about our batches"
              intro="Call or WhatsApp the academy and we will help you find the right batch for the player."
            />
            <ContactActions className="mt-8" />
          </div>

          <div data-theme="dusk" className="flex flex-col justify-center bg-jodhpur-700 p-6 sm:p-10">
            <dl className="space-y-6">
              <div className="relative min-h-11 pl-15">
                <dt className="text-sm text-sand-100">
                  <PanelIcon name="clock" />
                  Enquiry hours
                </dt>
                <dd className="font-display text-xl font-semibold text-heading">{site.hours}</dd>
              </div>
              <div className="relative min-h-11 pl-15">
                <dt className="text-sm text-sand-100">
                  <PanelIcon name="phone" />
                  Phone
                </dt>
                <dd className="font-display text-xl font-semibold text-heading">
                  {tel ? (
                    <a href={tel} className="underline-offset-4 hover:underline">
                      {site.phone}
                    </a>
                  ) : (
                    <PlaceholderText value={site.phone} />
                  )}
                </dd>
              </div>
              <div className="relative min-h-11 pl-15">
                <dt className="text-sm text-sand-100">
                  <PanelIcon name="mapPin" />
                  Address
                </dt>
                <dd className="text-heading">
                  {site.address}
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 flex w-fit items-center gap-1.5 py-1.5 font-semibold text-saffron-300 underline underline-offset-4 hover:text-white"
                  >
                    Get directions <Icon name="external" className="size-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <h3 className="mt-14 text-center font-display text-2xl font-semibold text-heading">How to join</h3>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {joinSteps.map((step, i) => (
          <li
            key={step.title}
            className="reveal lift flex items-start gap-4 rounded-2xl border border-sand-300/70 bg-sand-100 p-6"
          >
            <span aria-hidden="true" className="font-display text-4xl font-semibold leading-none text-jodhpur-600">
              {i + 1}
            </span>
            <div>
              <h4 className="font-display text-xl font-semibold text-heading">{step.title}</h4>
              <p className="mt-1 leading-relaxed text-body">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function PanelIcon({ name }: { name: IconName }) {
  return (
    <span className="absolute left-0 top-0 grid size-11 place-items-center rounded-xl bg-saffron-500 text-dusk-900">
      <Icon name={name} />
    </span>
  );
}
