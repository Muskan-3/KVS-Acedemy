import { getAdmin } from "@/lib/admin/auth";
import { allStudents, parseStudentFilters } from "@/lib/admin/data";
import { batchOptions } from "@/lib/forms/registration";

const batchName = new Map(batchOptions.map((o) => [o.value, o.label]));

/** Quotes a value, and stops a spreadsheet from running text like "=1+1" as a formula. */
function cell(value: string | null): string {
  const text = value ?? "";
  const safe = /^[\s]*[=+\-@]/.test(text) || /^[\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!(await getAdmin())) return new Response("Not allowed", { status: 401 });

  const filters = parseStudentFilters(Object.fromEntries(new URL(request.url).searchParams));
  const students = await allStudents(filters);
  const header = [
    "Registered on", "Status", "Student", "Date of birth", "Gender", "Batch",
    "Experience", "Parent / guardian", "Parent's phone", "Address", "Message",
  ];
  const rows = students.map((s) => [
    s.created_at.slice(0, 10), s.status, s.student_name, s.date_of_birth, s.gender, batchName.get(s.batch) ?? s.batch,
    s.experience, s.parent_name, s.parent_phone, s.address, s.message,
  ]);
  // The byte order mark makes Excel read Hindi names correctly.
  const csv = "\uFEFF" + [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n";
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kvs-students-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
