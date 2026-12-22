import type { ImageCredit } from "@/config/images";
import { cn } from "@/lib/cn";

export function PhotoCredit({ credit, className }: { credit: ImageCredit; className?: string }) {
  return (
    <p className={cn("text-xs text-slate-400", className)}>
      Photo:{" "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
        {credit.author}
      </a>
      ,{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline hover:text-white">
        {credit.license}
      </a>
    </p>
  );
}
