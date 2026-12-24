import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type Tone = "info" | "warning";

const tones: Record<Tone, { box: string; icon: "info" | "alert"; iconColor: string }> = {
  info: { box: "border-jodhpur-600/40 bg-jodhpur-600/10", icon: "info", iconColor: "text-jodhpur-700" },
  warning: { box: "border-saffron-600/60 bg-saffron-500/15", icon: "alert", iconColor: "text-maroon-700" },
};

export function Notice({
  title,
  children,
  tone = "info",
  className,
}: {
  title: string;
  children?: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <div className={cn("flex gap-3 rounded-xl border p-4 sm:p-5", t.box, className)}>
      <Icon name={t.icon} className={cn("mt-0.5 size-6 shrink-0", t.iconColor)} />
      <div className="min-w-0">
        <p className="font-semibold text-heading">{title}</p>
        {children && <div className="mt-1 leading-relaxed text-body">{children}</div>}
      </div>
    </div>
  );
}
