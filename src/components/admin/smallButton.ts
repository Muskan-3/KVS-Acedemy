import { cn } from "@/lib/cn";

const tones = {
  plain: "border-dusk-900/40 text-heading hover:bg-sand-100",
  good: "border-jodhpur-700 bg-jodhpur-700 text-white hover:bg-jodhpur-600",
  danger: "border-red-700/60 text-red-800 hover:bg-red-50",
};

export type ButtonTone = keyof typeof tones;

export const smallButton = (tone: ButtonTone = "plain") =>
  cn(
    "inline-flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors disabled:opacity-60",
    tones[tone],
  );
