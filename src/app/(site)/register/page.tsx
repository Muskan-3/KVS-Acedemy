import type { Metadata } from "next";
import Link from "next/link";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { images } from "@/config/images";
import { retentionPeriod, showChat, site } from "@/config/site";

export const metadata: Metadata = {
  title: "Register",
  description: `Register a player at ${site.name}, ${site.city}.`,
};

export default function RegisterPage() {
  return (
    <>
      <PageHeader
        greeting={{ phrase: "पधारो सा", meaning: "Padharo sa: welcome" }}
        eyebrow="Join the academy"
        title="Player registration"
        intro="Fill in the player's details. A parent or guardian must complete this form."
        image={images.register}
      />
      <section className="py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-5 sm:p-8">
            <RegistrationForm />
          </div>
          <section
            id="privacy"
            aria-labelledby="privacy-title"
            className="mx-auto mt-8 max-w-3xl scroll-mt-24 rounded-2xl border border-sand-300/70 bg-sand-100 p-5 sm:p-8"
          >
            <h2 id="privacy-title" className="font-display text-2xl font-semibold text-heading">
              How we use these details
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-body">
              <li>
                We ask for the player&apos;s name, date of birth, gender and experience, and a parent&apos;s name, phone
                number and address, to handle the registration, choose a batch and contact the family.
              </li>
              <li>If you mention an injury or health condition, it is used only to keep the player safe in training.</li>
              <li>
                The details are stored in the academy&apos;s online database. Only the academy&apos;s admins can see them
                on this website; they are never shown to visitors.
              </li>
              {showChat && (
                <>
                  <li>
                    <strong className="text-heading">Academy admins can read all chats.</strong> Other students and parents
                    can&apos;t see your chat.
                  </li>
                  <li>
                    If you use the chat, we also store the parent&apos;s and student&apos;s names, age, phone number and
                    consent, the messages, and the name, email address and profile picture link from your Google account.
                  </li>
                </>
              )}
              <li>
                Registering does not give permission to publish photos of the player. The academy asks for that
                separately.
              </li>
              <li>
                How long we keep them: <PlaceholderText value={retentionPeriod} />
              </li>
              <li>
                To see, correct or delete the details, a parent can{" "}
                <Link href="/contact" className="text-accent underline">
                  contact the academy
                </Link>
                .
              </li>
            </ul>
          </section>
        </Container>
      </section>
    </>
  );
}
