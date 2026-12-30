import { Suspense } from "react";

/**
 * Shows the title at once while the content loads. The content must check for
 * an admin itself (requireAdmin or a function in lib/admin/data.ts), and
 * nothing private may go in the title: it is part of the prerendered page.
 *
 * Each page needs this boundary of its own. One shared by the whole panel, such
 * as a loading.tsx, is already on screen when an admin moves between pages, so
 * it can't show a loading state for the next page.
 */
export function AdminPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h1 className="mb-6 font-display text-3xl font-semibold text-heading">{title}</h1>
      <Suspense
        fallback={
          <p role="status" className="py-16 text-center text-body">
            Loading…
          </p>
        }
      >
        {children}
      </Suspense>
    </>
  );
}
