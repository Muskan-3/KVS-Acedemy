import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { LeheriyaDivider } from "@/components/decor/LeheriyaDivider";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { signOut } from "@/lib/admin/actions";

/** Shows no private data: each page checks for an admin before loading anything. */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header data-theme="dusk" className="bg-dusk-900">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          <Logo />
          <div className="flex items-center gap-5 text-sm">
            <Link href="/" className="py-2 text-slate-300 hover:text-white">
              View website
            </Link>
            <form action={signOut}>
              <button type="submit" className="cursor-pointer py-2 font-medium text-saffron-400 hover:text-saffron-300">
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>
      <LeheriyaDivider />
      <div data-theme="sand" className="flex-1">
        <AdminNav />
        <main id="main">
          <Container className="py-8 sm:py-10">{children}</Container>
        </main>
      </div>
    </>
  );
}
