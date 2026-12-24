import type { SiteImage } from "@/config/images";
import { Greeting } from "../decor/Greeting";
import { JharokhaFrame } from "../decor/JharokhaFrame";
import { LeheriyaDivider } from "../decor/LeheriyaDivider";
import { Container } from "./Container";
import { Photo } from "./Photo";
import { PhotoCredit } from "./PhotoCredit";
import { SectionHeading } from "./SectionHeading";

/** Compact sandstone title band at the top of each inner page; the photo shows from tablet size up. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  greeting,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  image?: SiteImage;
  greeting?: { phrase: string; meaning: string };
}) {
  return (
    <>
      <section className="overflow-hidden bg-sand-100">
        <Container className="flex items-center justify-between gap-10 py-9 md:py-8">
          <div className="animate-fade-up">
            {greeting && <Greeting {...greeting} className="mb-4" />}
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
          </div>
          {image && (
            <figure className="hidden w-64 shrink-0 md:block lg:w-72">
              <JharokhaFrame className="rounded-xl">
                <Photo image={image} sizes="288px" />
              </JharokhaFrame>
              {image.credit && <PhotoCredit credit={image.credit} className="mt-2 text-center" />}
            </figure>
          )}
        </Container>
      </section>
      <LeheriyaDivider />
    </>
  );
}
