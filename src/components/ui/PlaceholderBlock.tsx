import { cn } from "@/lib/cn";

/** A clearly marked box for content the academy still needs to provide. */
export function PlaceholderBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-xl border-2 border-dashed border-saffron-400/60 bg-saffron-500/5 p-5 text-slate-300",
        className,
      )}
    >
      <p className="mb-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-saffron-300">
        Placeholder
      </p>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
