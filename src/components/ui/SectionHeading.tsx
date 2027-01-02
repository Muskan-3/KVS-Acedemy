import { cn } from "@/lib/cn";

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  as: Heading = "h2",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("reveal max-w-2xl bandhani", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      )}
      <Heading id={id} className="font-display text-3xl font-semibold leading-tight text-heading sm:text-4xl">
        {title}
      </Heading>
      {intro && <p className="mt-4 text-lg leading-relaxed text-body">{intro}</p>}
    </div>
  );
}
