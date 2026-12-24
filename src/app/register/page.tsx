import type { Metadata } from "next";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { images } from "@/config/images";
import { site } from "@/config/site";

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
        </Container>
      </section>
    </>
  );
}
