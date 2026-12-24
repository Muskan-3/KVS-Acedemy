import { cn } from "@/lib/cn";

/** A clearly marked box for content the academy still needs to provide. */
export function PlaceholderBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-dashed border-accent/50 bg-white/50 p-5 text-body", className)}>
      <p className="mb-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">Placeholder</p>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
