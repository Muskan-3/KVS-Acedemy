import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-24 sm:py-32">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-saffron-400">Error 404</p>
      <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-wide text-white sm:text-5xl">
        Out of bounds!
      </h1>
      <p className="mt-4 max-w-lg text-lg text-slate-300">We couldn&apos;t find that page. It may have moved.</p>
      <ButtonLink href="/" className="mt-8">
        Back to home
      </ButtonLink>
    </Container>
  );
}
