import Link from "next/link";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses, Empty, Pagination, StatusBadge } from "@/components/admin/parts";
import { smallButton } from "@/components/admin/smallButton";
import { Icon } from "@/components/ui/Icon";
import { site, whatsappHref } from "@/config/site";
import { deleteMessage, setMessageStatus } from "@/lib/admin/actions";
import { listMessages, messageStatuses, PAGE_SIZE, parseMessageStatus, parsePage } from "@/lib/admin/data";
import { formatDateTime } from "@/lib/dates";

export const metadata = { title: "Messages" };

export default function MessagesPage({ searchParams }: PageProps<"/admin/messages">) {
  return (
    <AdminPage title="Messages">
      <Messages searchParams={searchParams} />
    </AdminPage>
  );
}

async function Messages({ searchParams }: Pick<PageProps<"/admin/messages">, "searchParams">) {
  const params = await searchParams;
  const status = parseMessageStatus(params);
  const page = parsePage(params);
  const { messages, total } = await listMessages(status, page);

  return (
    <>
      <nav aria-label="Filter messages" className="mb-6 flex flex-wrap gap-2">
        {(["", ...messageStatuses] as const).map((s) => (
          <Link
            key={s}
            href={s ? `/admin/messages?status=${s}` : "/admin/messages"}
            aria-current={s === status ? "true" : undefined}
            className={`${smallButton(s === status ? "good" : "plain")} capitalize`}
          >
            {s || "All"}
          </Link>
        ))}
      </nav>
      {messages.length === 0 ? (
        <Empty>{status ? `No ${status} messages.` : "No messages yet."}</Empty>
      ) : (
        <ul className="space-y-4">
          {messages.map((m) => (
            <li key={m.id} className={cardClasses}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h2 className="font-display text-xl font-semibold text-heading [overflow-wrap:anywhere]">{m.name}</h2>
                <StatusBadge status={m.status} />
              </div>
              <p className="mt-1 text-sm text-body [overflow-wrap:anywhere]">
                {formatDateTime(m.created_at)} ·{" "}
                <a href={`tel:+91${m.phone}`} className="text-accent underline">
                  {m.phone}
                </a>
                {m.email && (
                  <>
                    {" "}
                    ·{" "}
                    <a href={`mailto:${m.email}`} className="text-accent underline">
                      {m.email}
                    </a>
                  </>
                )}
              </p>
              <p className="mt-3 whitespace-pre-line text-heading [overflow-wrap:anywhere]">{m.message}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`${whatsappHref(m.phone)}?text=${encodeURIComponent(`Hello ${m.name}, this is ${site.name}. `)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={smallButton("good")}
                >
                  <Icon name="chat" className="size-4" /> Reply on WhatsApp
                </a>
                {m.status === "new" && (
                  <ActionButton action={setMessageStatus} fields={{ id: m.id, status: "read" }} label="Mark read" about={m.name} />
                )}
                {m.status !== "replied" && (
                  <ActionButton action={setMessageStatus} fields={{ id: m.id, status: "replied" }} label="Mark replied" about={m.name} />
                )}
                <ActionButton
                  action={deleteMessage}
                  fields={{ id: m.id }}
                  label="Delete"
                  about={m.name}
                  tone="danger"
                  confirm={`Delete the message from ${m.name} for good? This can't be undone.`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination path="/admin/messages" query={status ? { status } : {}} page={page} total={total} pageSize={PAGE_SIZE} />
    </>
  );
}
