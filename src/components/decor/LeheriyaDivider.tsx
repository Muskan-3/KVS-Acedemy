import { cn } from "@/lib/cn";

/** Thin band of leheriya (tie-dye wave) stripes between sections. */
export function LeheriyaDivider({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("leheriya h-4 w-full", className)} />;
}
