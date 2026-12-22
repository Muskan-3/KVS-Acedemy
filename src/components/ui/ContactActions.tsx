import { site, telHref, whatsappHref } from "@/config/site";
import { cn } from "@/lib/cn";
import { buttonClasses } from "./ButtonLink";
import { Icon } from "./Icon";

/** Call and WhatsApp buttons; shown disabled until a real number is set in site.ts. */
export function ContactActions({ className }: { className?: string }) {
  const tel = telHref(site.phone);
  const wa = whatsappHref(site.whatsapp);
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      {tel ? (
        <a href={tel} className={buttonClasses("primary")}>
          <Icon name="phone" className="size-5" /> Call the academy
        </a>
      ) : (
        <DisabledAction icon="phone" label="Call" />
      )}
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClasses("outline")}>
          <Icon name="chat" className="size-5" /> WhatsApp us
        </a>
      ) : (
        <DisabledAction icon="chat" label="WhatsApp" />
      )}
    </div>
  );
}

function DisabledAction({ icon, label }: { icon: "phone" | "chat"; label: string }) {
  return (
    <span
      aria-disabled="true"
      title="Placeholder: add the real number in src/config/site.ts"
      className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full border-2 border-dashed border-saffron-400/60 px-6 font-display text-base font-semibold uppercase tracking-wider text-saffron-300/80"
    >
      <Icon name={icon} className="size-5" /> {label}: number coming soon
    </span>
  );
}
