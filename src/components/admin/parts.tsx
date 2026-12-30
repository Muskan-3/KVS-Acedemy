import Link from "next/link";
import { cn } from "@/lib/cn";
import { smallButton } from "./smallButton";

export const cardClasses = "rounded-2xl border border-sand-300/70 bg-white/70 p-5 shadow-sm shadow-sand-300/40";
export const inputClasses =
  "block min-h-11 w-full rounded-xl border border-dusk-900/50 bg-white px-3 text-base text-dusk-900 focus:border-jodhpur-600";

export function AdminHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="font-display text-3xl font-semibold text-heading">{title}</h1>
      {children}
    </div>
  );
}

const statusColors: Record<string, string> = {
  pending: "bg-saffron-500/25 text-dusk-900",
  new: "bg-saffron-500/25 text-dusk-900",
  approved: "bg-jodhpur-700 text-white",
  replied: "bg-jodhpur-700 text-white",
  rejected: "bg-maroon-700/15 text-maroon-700",
  read: "bg-sand-200 text-dusk-900",
  draft: "bg-sand-200 text-dusk-900",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-semibold capitalize", statusColors[status])}>{status}</span>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-sand-300 p-8 text-center text-body">{children}</p>;
}

/** Previous and next links; `query` holds the current filters. */
export function Pagination({
  path,
  query,
  page,
  total,
  pageSize,
}: {
  path: string;
  query: Record<string, string>;
  page: number;
  total: number;
  pageSize: number;
}) {
  const pages = Math.ceil(total / pageSize);
  if (pages <= 1) return null;
  const href = (n: number) => `${path}?${new URLSearchParams({ ...query, page: String(n) })}`;
  return (
    <nav aria-label="Pages" className="mt-6 flex items-center justify-between gap-4 text-body">
      {page > 1 ? <Link href={href(page - 1)} className={smallButton()}>Previous</Link> : <span />}
      <span>
        Page {page} of {pages}
      </span>
      {page < pages ? <Link href={href(page + 1)} className={smallButton()}>Next</Link> : <span />}
    </nav>
  );
}
