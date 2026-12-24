import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { creditedImages } from "@/config/images";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  const photos = creditedImages();
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading
        as="h1"
        eyebrow="Credits"
        title="Photo credits"
        intro="The kabaddi photos on this site are free-licensed images from Wikimedia Commons. They show kabaddi in general and are not photos of KVS Kabaddi Academy or its players."
      />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {photos.map(({ src, alt, credit }) =>
          src && credit ? (
            <li
              key={src}
              className="flex gap-4 rounded-xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40 p-3"
            >
              <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-lg">
                <Image src={src} alt={alt} fill sizes="96px" className="object-cover" />
              </div>
              <div className="min-w-0 text-sm leading-relaxed">
                <p className="font-medium text-heading">
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-accent"
                  >
                    {credit.title}
                  </a>
                </p>
                <p className="text-body">by {credit.author}</p>
                <p className="text-body">
                  Licence:{" "}
                  <a
                    href={credit.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer license"
                    className="underline hover:text-accent"
                  >
                    {credit.license}
                  </a>
                  . Resized and cropped for display.
                </p>
              </div>
            </li>
          ) : null,
        )}
      </ul>
    </Container>
  );
}
