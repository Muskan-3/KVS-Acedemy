import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DetailsForm } from "@/components/chat/DetailsForm";
import { StudentChat } from "@/components/chat/StudentChat";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/config/site";
import { signInWithGoogle, signOutOfChat } from "@/lib/chat/actions";
import { getChatProfile, getStudent } from "@/lib/chat/session";
import { chatEnv } from "@/lib/supabase/chat";

export const metadata: Metadata = {
  title: "Chat",
  description: `Students and parents can send a message to ${site.name}, ${site.city}.`,
};

const problems: Record<string, string> = {
  signin: "Google sign-in wasn't completed. Please try again.",
  busy: "Too many sign-in attempts. Please try again in 10 minutes.",
};

export default function ChatPage({ searchParams }: PageProps<"/chat">) {
  return (
    <>
      <PageHeader eyebrow="Students and parents" title="Chat with the academy" />
      <section className="py-8 sm:py-12">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Suspense
              fallback={
                <p role="status" className="py-16 text-center text-body">
                  Loading…
                </p>
              }
            >
              <Chat searchParams={searchParams} />
            </Suspense>
          </div>
        </Container>
      </section>
    </>
  );
}

const card = "rounded-2xl border border-sand-300/70 bg-white/70 p-5 shadow-sm shadow-sand-300/40 sm:p-8";

async function Chat({ searchParams }: Pick<PageProps<"/chat">, "searchParams">) {
  const problem = (await searchParams).problem;
  const student = await getStudent();
  const env = chatEnv();
  if (!env) return <NotReady />;

  if (!student) {
    return (
      <div className={card}>
        {typeof problem === "string" && problems[problem] && (
          <Notice tone="warning" title={problems[problem]} className="mb-6" />
        )}
        <p className="leading-relaxed text-body">
          Sign in with a Google account to send the academy a message and read its replies. A parent or guardian must
          give consent before the chat opens.
        </p>
        <p className="mt-3 leading-relaxed text-body">
          <strong className="text-heading">Academy admins can read all chats.</strong> Other students and parents
          can&apos;t see yours.{" "}
          <Link href="/register#privacy" className="text-accent underline">
            How we use your details
          </Link>
        </p>
        <form action={signInWithGoogle} className="mt-6">
          <button type="submit" className={buttonClasses("primary", "cursor-pointer")}>
            Continue with Google
          </button>
        </form>
      </div>
    );
  }

  const profile = await getChatProfile(student.id).catch((error: Error) => {
    console.error("[chat]", error.message);
    return "error" as const;
  });
  if (profile === "error") return <NotReady />;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 text-sm text-body">
        <p className="[overflow-wrap:anywhere]">Signed in as {student.email}</p>
        <form action={signOutOfChat}>
          <button type="submit" className="cursor-pointer py-2 font-medium text-accent underline">
            Sign out
          </button>
        </form>
      </div>
      {profile ? (
        <StudentChat
          config={{ url: env.url, key: env.key, tokenPath: "/chat/token", userId: student.id }}
          profile={profile}
        />
      ) : (
        <div className={card}>
          <h2 className="mb-6 font-display text-2xl font-semibold text-heading">Before you start</h2>
          <DetailsForm />
        </div>
      )}
    </>
  );
}

function NotReady() {
  return (
    <Notice tone="warning" title="The chat isn't available right now">
      <p>
        Please try again later, or{" "}
        <Link href="/contact" className="text-accent underline">
          contact the academy
        </Link>
        .
      </p>
    </Notice>
  );
}
