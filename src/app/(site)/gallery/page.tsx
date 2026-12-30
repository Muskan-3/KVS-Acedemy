import type { Metadata } from "next";
import { JharokhaFrame } from "@/components/decor/JharokhaFrame";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images, type SiteImage } from "@/config/images";
import { site } from "@/config/site";
import { achievements } from "@/content/achievements";
import { cn } from "@/lib/cn";
import { getGalleryUploads } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery & Achievements",
  description: `Photos and achievements from ${site.name}, ${site.city}.`,
};

export default async function GalleryPage() {
  const uploads = await getGalleryUploads();
  const photos: SiteImage[] = [
    ...images.galleryPhotos.filter((photo) => photo.src),
    ...uploads.map(({ url, ...photo }) => ({ ...photo, src: url })),
  ];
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
          {photos.length === 0 && <p className="mt-8 text-lg text-body">Photos coming soon.</p>}
          <ul className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => {
              const portrait = photo.height > photo.width;
              return (
                <li key={photo.src} className={cn("reveal", !portrait && "sm:col-span-2")}>
                  <figure className="overflow-hidden rounded-2xl border border-sand-300/70 bg-white/70 shadow-sm shadow-sand-300/40">
                    <JharokhaFrame portrait={portrait} ratio={photo.width / photo.height}>
                      <Photo
                        image={photo}
                        sizes={
                          portrait
                            ? "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                            : "(min-width: 1024px) 740px, 100vw"
                        }
                      />
                    </JharokhaFrame>
                    <figcaption className="p-4 text-sm leading-snug text-body [overflow-wrap:anywhere]">{photo.alt}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="achievements-title" className="bg-sand-100 py-16 sm:py-20">
        <Container>
          <SectionHeading id="achievements-title" eyebrow="Achievements" title="Results & honours" />
          {achievements.length === 0 ? (
            <p className="mt-8 text-lg text-body">Achievements coming soon.</p>
          ) : (
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {achievements.map((a, i) => (
                <li key={i} className="reveal rounded-2xl border border-sand-300/70 bg-sand-50 p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-saffron-500 text-dusk-900">
                    <Icon name="trophy" />
                  </span>
                  <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                    <PlaceholderText value={a.year} />
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-heading">
                    <PlaceholderText value={a.title} />
                  </h3>
                  <p className="mt-2 leading-relaxed text-body">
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
