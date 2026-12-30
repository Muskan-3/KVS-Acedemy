import "server-only";
import { batchOptions } from "../forms/registration";
import { galleryUrl } from "../content";
import { createServerSupabase } from "../supabase/server";
import { requireAdmin } from "./auth";

export const PAGE_SIZE = 25;
export const studentStatuses = ["pending", "approved", "rejected"] as const;
export const messageStatuses = ["new", "read", "replied"] as const;
export type StudentStatus = (typeof studentStatuses)[number];
export type MessageStatus = (typeof messageStatuses)[number];

export type Student = {
  id: string;
  created_at: string;
  status: StudentStatus;
  student_name: string;
  date_of_birth: string;
  gender: string;
  parent_name: string;
  parent_phone: string;
  address: string;
  batch: string;
  experience: string;
  message: string | null;
};
export type Message = {
  id: string;
  created_at: string;
  status: MessageStatus;
  name: string;
  phone: string;
  email: string | null;
  message: string;
};
export type Post = {
  id: string;
  created_at: string;
  kind: "tip" | "announcement";
  title: string;
  body: string;
  published: boolean;
};
export type GalleryPhoto = { id: string; path: string; alt: string; width: number; height: number; url: string };

const STUDENT_COLUMNS =
  "id, created_at, status, student_name, date_of_birth, gender, parent_name, parent_phone, address, batch, experience, message";

type Params = Record<string, string | string[] | undefined>;
export type StudentFilters = { q: string; status: StudentStatus | ""; batch: string };

const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";
const pick = <T extends string>(value: string, allowed: readonly T[]): T | "" =>
  allowed.includes(value as T) ? (value as T) : "";

export function parsePage(params: Params): number {
  const page = Number.parseInt(one(params.page), 10);
  return page > 0 && page < 10_000 ? page : 1;
}

export function parseStudentFilters(params: Params): StudentFilters {
  return {
    q: one(params.q).trim().slice(0, 80),
    status: pick(one(params.status), studentStatuses),
    batch: pick(one(params.batch), batchOptions.map((o) => o.value)),
  };
}

export function parseMessageStatus(params: Params): MessageStatus | "" {
  return pick(one(params.status), messageStatuses);
}

function studentQuery({ q, status, batch }: StudentFilters) {
  let query = createServerSupabase().from("students").select(STUDENT_COLUMNS, { count: "exact" });
  if (status) query = query.eq("status", status);
  if (batch) query = query.eq("batch", batch);

  // Keep only name characters, so the text can't change the meaning of the filter below.
  const text = q.replace(/[^\p{L}\p{M}\p{N} .'-]/gu, " ").trim();
  if (text) {
    const matches = [`student_name.ilike."%${text}%"`, `parent_name.ilike."%${text}%"`];
    const digits = text.replace(/\D/g, "").slice(-10);
    if (digits.length >= 3) matches.push(`parent_phone.ilike."%${digits}%"`);
    query = query.or(matches.join(","));
  } else if (q) {
    query = query.is("id", null); // Only symbols were typed: nothing can match.
  }
  return query.order("created_at", { ascending: false }).order("id");
}

/** Throws so the admin sees an error page, never a wrong "nothing here". */
function check(error: { code?: string; message: string } | null) {
  if (error) throw new Error(`Database error ${error.code ?? ""}: ${error.message}`);
}

export async function listStudents(filters: StudentFilters, page: number) {
  await requireAdmin();
  const from = (page - 1) * PAGE_SIZE;
  const { data, count, error } = await studentQuery(filters).range(from, from + PAGE_SIZE - 1);
  if (error?.code === "PGRST103") return { students: [], total: 0 }; // Page number past the end.
  check(error);
  return { students: (data ?? []) as Student[], total: count ?? 0 };
}

/** Every matching student, for the CSV file. */
export async function allStudents(filters: StudentFilters): Promise<Student[]> {
  await requireAdmin();
  const chunk = 500;
  const rows: Student[] = [];
  for (;;) {
    const { data, count, error } = await studentQuery(filters).range(rows.length, rows.length + chunk - 1);
    if (error?.code === "PGRST103") return rows;
    check(error);
    rows.push(...((data ?? []) as Student[]));
    if (!data?.length || rows.length >= (count ?? 0)) return rows;
  }
}

export async function getDashboard() {
  await requireAdmin();
  const db = createServerSupabase();
  const count = async (table: "students" | "messages", status?: string) => {
    const query = db.from(table).select("id", { count: "exact", head: true });
    const { count: rows, error } = await (status ? query.eq("status", status) : query);
    check(error);
    return rows ?? 0;
  };
  const [total, pending, approved, rejected, newMessages, latest] = await Promise.all([
    count("students"),
    count("students", "pending"),
    count("students", "approved"),
    count("students", "rejected"),
    count("messages", "new"),
    db
      .from("students")
      .select("id, student_name, batch, created_at")
      .eq("status", "pending")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);
  check(latest.error);
  return { total, pending, approved, rejected, newMessages, latest: latest.data ?? [] };
}

export async function listMessages(status: MessageStatus | "", page: number) {
  await requireAdmin();
  const from = (page - 1) * PAGE_SIZE;
  let query = createServerSupabase()
    .from("messages")
    .select("id, created_at, status, name, phone, email, message", { count: "exact" });
  if (status) query = query.eq("status", status);
  const { data, count, error } = await query
    .order("created_at", { ascending: false })
    .order("id")
    .range(from, from + PAGE_SIZE - 1);
  if (error?.code === "PGRST103") return { messages: [], total: 0 };
  check(error);
  return { messages: (data ?? []) as Message[], total: count ?? 0 };
}

export async function listPosts(): Promise<Post[]> {
  await requireAdmin();
  const { data, error } = await createServerSupabase()
    .from("posts")
    .select("id, created_at, kind, title, body, published")
    .order("created_at", { ascending: false })
    .limit(500);
  check(error);
  return (data ?? []) as Post[];
}

export async function listGalleryPhotos(): Promise<GalleryPhoto[]> {
  await requireAdmin();
  const { data, error } = await createServerSupabase()
    .from("gallery_photos")
    .select("id, path, alt, width, height")
    .order("created_at", { ascending: false })
    .limit(500);
  check(error);
  return (data ?? []).map((photo) => ({ ...photo, url: galleryUrl(photo.path) }));
}
