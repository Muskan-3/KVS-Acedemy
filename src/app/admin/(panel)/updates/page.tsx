import Link from "next/link";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses, Empty, StatusBadge } from "@/components/admin/parts";
import { PostForm } from "@/components/admin/PostForm";
import { smallButton } from "@/components/admin/smallButton";
import { deletePost } from "@/lib/admin/actions";
import { listPosts } from "@/lib/admin/data";
import { formatDay } from "@/lib/dates";

export const metadata = { title: "Tips & news" };

export default function AdminUpdatesPage({ searchParams }: PageProps<"/admin/updates">) {
  return (
    <AdminPage title="Tips & news">
      <Posts searchParams={searchParams} />
    </AdminPage>
  );
}

async function Posts({ searchParams }: Pick<PageProps<"/admin/updates">, "searchParams">) {
  const { edit } = await searchParams;
  const posts = await listPosts();
  const editing = posts.find((p) => p.id === edit);

  return (
    <>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section className={cardClasses}>
          <h2 className="mb-5 font-display text-xl font-semibold text-heading">{editing ? "Edit" : "Add new"}</h2>
          <PostForm key={editing?.id ?? "new"} post={editing} />
        </section>
        <section>
          <p className="mb-4 text-body">
            Until you publish your first tip, the website shows sample tips. The same goes for announcements.
          </p>
          {posts.length === 0 ? (
            <Empty>Nothing here yet.</Empty>
          ) : (
            <ul className="space-y-4">
              {posts.map((p) => (
                <li key={p.id} className={cardClasses}>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-body">
                    {p.kind === "tip" ? "Coach's tip" : "Announcement"} · {formatDay(p.created_at)}
                    {!p.published && <StatusBadge status="draft" />}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-heading [overflow-wrap:anywhere]">{p.title}</h3>
                  <p className="mt-1 whitespace-pre-line text-body [overflow-wrap:anywhere]">{p.body}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={`/admin/updates?edit=${p.id}`} className={smallButton()}>
                      Edit<span className="sr-only">: {p.title}</span>
                    </Link>
                    <ActionButton
                      action={deletePost}
                      fields={{ id: p.id }}
                      label="Delete"
                      about={p.title}
                      tone="danger"
                      confirm={`Delete “${p.title}” for good?`}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
