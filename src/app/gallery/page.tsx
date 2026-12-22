import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { achievements } from "@/content/achievements";

export const metadata: Metadata = {
  title: "Gallery & Achievements",
  description: `Photos and achievements from ${site.name}, ${site.city}.`,
};

export default function GalleryPage() {
  const stockOnly = images.galleryPhotos.every((p) => p.credit);
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Gallery & achievements"
        intro="Moments from the court, and the results our players work for."
        image={images.gallery}
      />

      <section aria-labelledby="photos-title" className="py-16 sm:py-20">
        <Container>
          <SectionHeading id="photos-title" eyebrow="Photos" title="On the court" />
          {stockOnly && (
            <Notice className="mt-8" title="These are sample kabaddi photos, not photos of the academy">
              They are free-licensed images from Wikimedia Commons (see{" "}
              <Link href="/credits" className="underline hover:text-white">
                photo credits
              </Link>
              ). Real photos from academy training and matches will replace them.
            </Notice>
          )}
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.galleryPhotos.map((photo, i) => (
              <li key={photo.src ?? i} className="reveal">
                <figure className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900">
                  <div className="group relative aspect-[4/3] overflow-hidden">
                    <Photo
                      image={photo}
                      sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                      className="transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="space-y-1 p-4">
                    <p className="text-sm leading-snug text-slate-200">{photo.alt}</p>
                    {photo.credit && <PhotoCredit credit={photo.credit} />}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="achievements-title" className="border-t border-white/10 bg-navy-900 py-16 sm:py-20">
        <Container>
          <SectionHeading id="achievements-title" eyebrow="Achievements" title="Results & honours" />
          {achievements.length === 0 ? (
            <p className="mt-8 text-lg text-slate-300">Achievements coming soon.</p>
          ) : (
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {achievements.map((a, i) => (
                <li key={i} className="reveal rounded-2xl border border-white/10 bg-navy-950/60 p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-saffron-500 text-navy-950">
                    <Icon name="trophy" />
                  </span>
                  <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-saffron-400">
                    <PlaceholderText value={a.year} />
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide text-white">
                    <PlaceholderText value={a.title} />
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-300">
                    <PlaceholderText value={a.detail} />
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>
    </>
  );
}
