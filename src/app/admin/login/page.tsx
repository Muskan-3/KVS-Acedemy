import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { LeheriyaDivider } from "@/components/decor/LeheriyaDivider";
import { Logo } from "@/components/layout/Logo";
import { getAdmin } from "@/lib/admin/auth";

export const metadata = { title: "Sign in" };

async function SkipIfSignedIn() {
  // If the admins table can't be read, still show the form: signing in explains the problem.
  if (await getAdmin().catch(() => null)) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main id="main" data-theme="sand" className="grid flex-1 place-items-center bg-sand-100 px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-sand-300/70 bg-sand-50 shadow-sm shadow-sand-300/40">
        <LeheriyaDivider />
        <div className="p-6 sm:p-8">
          <Logo />
          <h1 className="mt-8 font-display text-3xl font-semibold text-heading">Admin sign in</h1>
          <p className="mb-6 mt-2 text-body">For academy staff only.</p>
          <LoginForm />
        </div>
      </div>
      <Suspense>
        <SkipIfSignedIn />
      </Suspense>
    </main>
  );
}
