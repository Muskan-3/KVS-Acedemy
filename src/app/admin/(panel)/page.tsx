import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/admin/auth";
import { getDashboard } from "@/lib/admin/data";
import { formatDay } from "@/lib/dates";
import { batchOptions } from "@/lib/forms/registration";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <AdminPage title="Dashboard">
      <Dashboard />
    </AdminPage>
  );
}

async function Dashboard() {
  const admin = await requireAdmin();
  const d = await getDashboard();
  const stats = [
    { label: "All students", value: d.total, href: "/admin/students" },
    { label: "Pending", value: d.pending, href: "/admin/students?status=pending" },
    { label: "Approved", value: d.approved, href: "/admin/students?status=approved" },
    { label: "Rejected", value: d.rejected, href: "/admin/students?status=rejected" },
    { label: "New messages", value: d.newMessages, href: "/admin/messages?status=new" },
  ];
  return (
    <>
      <p className="mb-6 text-body">
        <span lang="hi" className="font-deva font-semibold text-accent">
          खम्मा घणी
        </span>
        , {admin.name}.
      </p>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className={`${cardClasses} block hover:border-saffron-500`}>
              <span className="block font-display text-4xl font-semibold text-jodhpur-600">{s.value}</span>
              <span className="text-body">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 mt-10 font-display text-xl font-semibold text-heading">Waiting for approval</h2>
      {d.latest.length === 0 ? (
        <p className="text-body">No registrations are waiting.</p>
      ) : (
        <ul className={`${cardClasses} divide-y divide-sand-300/70 py-1!`}>
          {d.latest.map((s) => (
            <li key={s.id} className="flex flex-wrap justify-between gap-x-6 py-3">
              <span className="font-medium text-heading">{s.student_name}</span>
              <span className="text-body">
                {batchOptions.find((o) => o.value === s.batch)?.label ?? s.batch} · {formatDay(s.created_at)}
              </span>
            </li>
          ))}
        </ul>
      )}
      {d.pending > 0 && (
        <Link href="/admin/students?status=pending" className="mt-4 inline-block py-2 text-accent underline">
          Review all pending students
        </Link>
      )}
    </>
  );
}
