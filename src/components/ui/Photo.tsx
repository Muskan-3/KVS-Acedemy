import Image from "next/image";
import type { SiteImage } from "@/config/images";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type Props = {
  image: SiteImage;
  sizes: string;
  className?: string;
  /** Load straight away; use only for the main image at the top of a page. */
  eager?: boolean;
};

/** Fills its (relatively positioned) parent, or shows a neat placeholder when there is no photo yet. */
export function Photo({ image, sizes, className, eager }: Props) {
  if (!image.src) {
    return (
      <div
        role="img"
        aria-label={`${image.alt} (photo coming soon)`}
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-sand-50 to-sand-100 text-body",
          className,
        )}
      >
        <Icon name="camera" className="size-10 text-accent" />
        <span className="font-display text-sm uppercase tracking-widest">Photo coming soon</span>
      </div>
    );
  }
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      quality={65}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={cn("object-cover", className)}
      style={{ objectPosition: image.position }}
    />
  );
}
