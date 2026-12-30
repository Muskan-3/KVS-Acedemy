import Form from "next/form";
import Link from "next/link";
import { ActionButton } from "@/components/admin/ActionButton";
import { AdminPage } from "@/components/admin/AdminPage";
import { cardClasses, Empty, inputClasses, Pagination, StatusBadge } from "@/components/admin/parts";
import { smallButton } from "@/components/admin/smallButton";
import { deleteStudent, setStudentStatus } from "@/lib/admin/actions";
import {
  listStudents,
  PAGE_SIZE,
  parsePage,
  parseStudentFilters,
  studentStatuses,
  type Student,
} from "@/lib/admin/data";
import { formatDateTime, formatDay } from "@/lib/dates";
import { batchOptions, experienceOptions, genderOptions } from "@/lib/forms/registration";
import { ageOn } from "@/lib/forms/validators";

export const metadata = { title: "Students" };

const label = (options: ReadonlyArray<{ value: string; label: string }>, value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

export default function StudentsPage({ searchParams }: PageProps<"/admin/students">) {
  return (
    <AdminPage title="Students">
      <Students searchParams={searchParams} />
    </AdminPage>
  );
}

async function Students({ searchParams }: Pick<PageProps<"/admin/students">, "searchParams">) {
  const params = await searchParams;
  const filters = parseStudentFilters(params);
  const page = parsePage(params);
  const { students, total } = await listStudents(filters, page);
  const query = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
  const filtered = Object.keys(query).length > 0;

  return (
    <>
      <Form
        key={JSON.stringify(filters)}
        action="/admin/students"
        className={`${cardClasses} mb-6 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]`}
      >
        <label className="text-sm text-body">
          Name or phone
          <input type="search" name="q" defaultValue={filters.q} maxLength={80} className={`${inputClasses} mt-1`} />
        </label>
        <label className="text-sm text-body">
          Status
          <select name="status" defaultValue={filters.status} className={`${inputClasses} mt-1 capitalize`}>
            <option value="">All</option>
            {studentStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm text-body">
          Batch
          <select name="batch" defaultValue={filters.batch} className={`${inputClasses} mt-1`}>
            <option value="">All</option>
            {batchOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-2">
          <button type="submit" className={smallButton("good")}>
            Search
          </button>
          {filtered && (
            <Link href="/admin/students" className={smallButton()}>
              Clear
            </Link>
          )}
        </div>
      </Form>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-body">
          {total} {total === 1 ? "student" : "students"}
          {filtered && " found"}
        </p>
        <a href={`/admin/students/export?${new URLSearchParams(query)}`} download className={smallButton()}>
          Export CSV{filtered ? " (this filter)" : ""}
        </a>
      </div>
      {students.length === 0 ? (
        <Empty>{filtered ? "No students match this search." : "No registrations yet."}</Empty>
      ) : (
        <ul className="space-y-4">
          {students.map((s) => (
            <StudentCard key={s.id} student={s} />
          ))}
        </ul>
      )}
      <Pagination path="/admin/students" query={query} page={page} total={total} pageSize={PAGE_SIZE} />
    </>
  );
}

function StudentCard({ student: s }: { student: Student }) {
  const [year, month, day] = s.date_of_birth.split("-").map(Number);
  const age = ageOn(new Date(year, month - 1, day), new Date());
  const details = [
    ["Date of birth", formatDay(s.date_of_birth)],
    ["Gender", label(genderOptions, s.gender)],
    ["Experience", label(experienceOptions, s.experience)],
    ["Address", s.address],
    ["Message", s.message ?? "None"],
    ["Registered", formatDateTime(s.created_at)],
  ];
  return (
    <li className={cardClasses}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="font-display text-xl font-semibold text-heading [overflow-wrap:anywhere]">{s.student_name}</h2>
        <StatusBadge status={s.status} />
      </div>
      <p className="mt-1 text-body">
        Age {age} · {label(batchOptions, s.batch)}
      </p>
      <p className="mt-1 text-body [overflow-wrap:anywhere]">
        Parent: {s.parent_name},{" "}
        <a href={`tel:+91${s.parent_phone}`} className="text-accent underline">
          {s.parent_phone}
        </a>
      </p>
      <details className="mt-2">
        <summary className="cursor-pointer py-2 text-accent">All details</summary>
        <dl className="grid gap-3 pt-2 sm:grid-cols-2">
          {details.map(([term, value]) => (
            <div key={term}>
              <dt className="text-sm text-body">{term}</dt>
              <dd className="whitespace-pre-line text-heading [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
      </details>
      <div className="mt-3 flex flex-wrap gap-2">
        {s.status !== "approved" && (
          <ActionButton action={setStudentStatus} fields={{ id: s.id, status: "approved" }} label="Approve" about={s.student_name} tone="good" />
        )}
        {s.status !== "rejected" && (
          <ActionButton action={setStudentStatus} fields={{ id: s.id, status: "rejected" }} label="Reject" about={s.student_name} />
        )}
        <ActionButton
          action={deleteStudent}
          fields={{ id: s.id }}
          label="Delete"
          about={s.student_name}
          tone="danger"
          confirm={`Delete ${s.student_name}'s registration for good? This can't be undone.`}
        />
      </div>
    </li>
  );
}
