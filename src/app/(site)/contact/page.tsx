import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactActions } from "@/components/ui/ContactActions";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { isPlaceholder, mapEmbedSrc, site, telHref, whatsappHref } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or message ${site.name}, ${site.city}, and find us on the map.`,
};

const details: Array<{ icon: IconName; label: string; value: string; href?: string | null }> = [
  { icon: "users", label: "Contact person", value: site.contactPerson },
  { icon: "phone", label: "Phone", value: site.phone, href: telHref(site.phone) },
  { icon: "chat", label: "WhatsApp", value: site.whatsapp, href: whatsappHref(site.whatsapp) },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "mapPin", label: "Address", value: site.address },
  { icon: "clock", label: "Enquiry hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="Questions about batches, fees or joining? Call, WhatsApp or send us a message."
      />

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-heading">Quick contact</h2>
              <ContactActions className="mt-4 lg:flex-col" />
            </div>

            <dl className="space-y-4 rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-6">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-3">
                  <Icon name={d.icon} className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <dt className="text-sm text-body">{d.label}</dt>
                    <dd className="break-words text-heading">
                      {d.href && !isPlaceholder(d.value) ? (
                        <a href={d.href} className="underline hover:text-accent">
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

          <div className="rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-heading">Send a message</h2>
            <p className="mb-6 mt-2 text-body">Fill in the form and the academy will reply by phone or email.</p>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-title" className="pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="map-title" className="font-display text-2xl font-semibold text-heading">
              Find us
            </h2>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-accent underline-offset-4 hover:underline"
            >
              Open in Google Maps <Icon name="external" className="size-4" />
            </a>
          </div>
          <div className="mt-5 overflow-hidden rounded-2xl border border-sand-300/70">
            <iframe
              title={`Map showing ${site.name}`}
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
