import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "dark" | "outlineDark";

const variants: Record<Variant, string> = {
  primary:
    "bg-saffron-500 text-navy-950 shadow-lg shadow-saffron-500/20 hover:bg-saffron-400 active:bg-saffron-600",
  outline: "border-2 border-white/70 text-white hover:border-saffron-400 hover:text-saffron-300",
  /** For use on saffron backgrounds. */
  dark: "bg-navy-950 text-white hover:bg-navy-800",
  outlineDark: "border-2 border-navy-950 text-navy-950 hover:bg-navy-950/10",
};

export const buttonClasses = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-display text-base font-semibold uppercase tracking-wider transition-colors duration-200",
    variants[variant],
    className,
  );

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
    </Link>
  );
}
