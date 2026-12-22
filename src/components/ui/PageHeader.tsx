import type { SiteImage } from "@/config/images";
import { Container } from "./Container";
import { Photo } from "./Photo";
import { PhotoCredit } from "./PhotoCredit";
import { SectionHeading } from "./SectionHeading";

/** Title band at the top of each inner page. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  image?: SiteImage;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-navy-900">
      {image && (
        <>
          <Photo image={image} sizes="100vw" eager className="-z-20" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        </>
      )}
      <Container className="py-14 sm:py-20">
        <div className="animate-fade-up">
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
        </div>
      </Container>
      {image?.credit && (
        <PhotoCredit
          credit={image.credit}
          className="absolute bottom-2 right-3 rounded bg-navy-950/60 px-2 py-0.5 text-[11px] text-slate-300"
        />
      )}
    </section>
  );
}
