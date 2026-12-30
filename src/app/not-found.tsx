import { SiteFrame } from "@/components/layout/SiteFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <SiteFrame>
      <Container className="flex flex-col items-start py-24 sm:py-32">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">Error 404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-heading sm:text-5xl">Out of bounds!</h1>
        <p className="mt-4 max-w-lg text-lg text-body">We couldn&apos;t find that page. It may have moved.</p>
        <ButtonLink href="/" className="mt-8">
          Back to home
        </ButtonLink>
      </Container>
    </SiteFrame>
  );
}
