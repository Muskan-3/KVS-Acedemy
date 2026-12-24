import { cn } from "@/lib/cn";

/** A Rajasthani phrase in Devanagari with its English meaning beside it. */
export function Greeting({
  phrase,
  meaning,
  className,
  style,
}: {
  phrase: string;
  meaning: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)} style={style}>
      <span lang="hi" className="font-deva text-3xl font-semibold leading-normal text-accent">
        {phrase}
      </span>
      <span className="text-sm text-body">{meaning}</span>
    </p>
  );
}
