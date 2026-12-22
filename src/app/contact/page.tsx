import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactActions } from "@/components/ui/ContactActions";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { images } from "@/config/images";
import { isPlaceholder, mapEmbedSrc, mapLinkHref, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or message ${site.name}, ${site.city}, and find the training ground.`,
};

const details: Array<{ icon: IconName; label: string; value: string }> = [
  { icon: "phone", label: "Phone", value: site.phone },
  { icon: "chat", label: "WhatsApp", value: site.whatsapp },
  { icon: "mail", label: "Email", value: site.email },
  { icon: "mapPin", label: "Training ground", value: site.address },
  { icon: "clock", label: "Enquiry hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions about batches, fees or joining? Call, WhatsApp or send us a message."
        image={images.contact}
      />

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">Quick contact</h2>
              <ContactActions className="mt-4 lg:flex-col" />
            </div>

            <dl className="space-y-4 rounded-2xl border border-white/10 bg-navy-900 p-6">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-3">
                  <Icon name={d.icon} className="mt-0.5 size-5 shrink-0 text-saffron-400" />
                  <div className="min-w-0">
                    <dt className="text-sm text-slate-400">{d.label}</dt>
                    <dd className="break-words text-white">
                      {d.label === "Email" && !isPlaceholder(d.value) ? (
                        <a href={`mailto:${d.value}`} className="underline hover:text-saffron-300">
                          {d.value}
                        </a>
                      ) : (
                        <PlaceholderText value={d.value} />
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-white/10 bg-navy-900 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">Send a message</h2>
            <p className="mb-6 mt-2 text-slate-300">
              Online messages aren&apos;t connected yet: the form checks your details but can&apos;t send them. For
              now, please call or WhatsApp.
            </p>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-title" className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="map-title" className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              Find us
            </h2>
            <a
              href={mapLinkHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-saffron-300 underline-offset-4 hover:underline"
            >
              Open in Google Maps <Icon name="external" className="size-4" />
            </a>
          </div>
          {isPlaceholder(site.address) && (
            <p className="mt-3 text-sm text-slate-400">
              <span className="rounded border border-dashed border-saffron-400/70 px-1.5 py-0.5 text-saffron-300">
                Placeholder
              </span>{" "}
              The map shows {site.city} until the training ground address is added.
            </p>
          )}
          <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title={`Map of ${site.mapQuery}`}
              src={mapEmbedSrc()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-80 w-full sm:h-96"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
