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
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-saffron-400">
          {eyebrow}
        </p>
      )}
      <Heading id={id} className="font-display text-3xl font-bold uppercase leading-tight tracking-wide text-white sm:text-4xl">
        {title}
      </Heading>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate-300">{intro}</p>}
    </div>
  );
}
