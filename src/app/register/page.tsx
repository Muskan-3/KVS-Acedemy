import type { Metadata } from "next";
import Link from "next/link";
import { RegistrationForm } from "@/components/forms/RegistrationForm";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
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
        eyebrow="Join the academy"
        title="Player registration"
        intro="Fill in the player's details. A parent or guardian must complete this form."
        image={images.register}
      />
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <Notice tone="warning" title="Online registration is coming soon" className="mb-8">
            This form checks your details but cannot send them yet. To register now, please{" "}
            <Link href="/contact" className="underline hover:text-white">
              contact the academy
            </Link>{" "}
            by phone or WhatsApp.
          </Notice>
          <div className="rounded-2xl border border-white/10 bg-navy-900 p-5 sm:p-8">
            <RegistrationForm />
          </div>
        </Container>
      </section>
    </>
  );
}
