"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { GALLERY_BUCKET, GALLERY_TAG, POSTS_TAG } from "../content";
import { createIpLimiter } from "../rateLimit";
import { createServerSupabase } from "../supabase/server";
import { createSessionClient, findAdminName, requireAdmin } from "./auth";
import { messageStatuses, studentStatuses } from "./data";

export type ActionState = { ok?: string; error?: string };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const NOT_SAVED = "That didn't work, so nothing was changed. Please try again.";
const GONE = "This entry no longer exists. Reload the page.";
const MIN_PASSWORD = 10;

const tooManyAttempts = createIpLimiter({ max: 10, windowMs: 10 * 60_000 });

const text = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};

function failed(what: string, error: { code?: string; message: string }): ActionState {
  console.error(`[admin] ${what}:`, error.code ?? "", error.message);
  return { error: NOT_SAVED };
}

// Anyone can send a request to these functions, so each one checks for an
// admin itself (sign-in and sign-out excepted) and re-checks its input.

export async function signIn(_: ActionState, form: FormData): Promise<ActionState> {
  const email = text(form, "email").trim();
  const password = text(form, "password");
  if (!email || !password) return { error: "Enter your email and password." };
  if (await tooManyAttempts()) return { error: "Too many attempts. Please try again in 10 minutes." };

  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.code === "invalid_credentials") return { error: "The email or password is wrong." };
    console.error("[admin] Sign-in failed:", error.code ?? "", error.message);
    return { error: "Sign-in isn't working right now. Please try again in a few minutes." };
  }

  let name: string | null;
  try {
    name = await findAdminName(data.user.id);
  } catch (cause) {
    console.error("[admin]", cause instanceof Error ? cause.message : cause);
    await supabase.auth.signOut({ scope: "local" });
    return { error: "The admin panel isn't set up yet. Run supabase/admin.sql in Supabase, then try again." };
  }
  if (!name) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: "This account is not an admin." };
  }
  redirect("/admin");
}

export async function signOut(): Promise<void> {
  const supabase = await createSessionClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}

export async function changePassword(_: ActionState, form: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const next = text(form, "new-password");
  if (next.length < MIN_PASSWORD) return { error: `Use at least ${MIN_PASSWORD} characters for the new password.` };
  if (next !== text(form, "repeat-password")) return { error: "The two new passwords don't match." };
  if (await tooManyAttempts()) return { error: "Too many attempts. Please try again in 10 minutes." };

  const supabase = await createSessionClient();
  const current = await supabase.auth.signInWithPassword({ email: admin.email, password: text(form, "current-password") });
  if (current.error) return { error: "The current password is wrong." };
  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) {
    if (error.code === "same_password") return { error: "Choose a password different from the current one." };
    if (error.code === "weak_password") return { error: "That password is too easy to guess. Choose a stronger one." };
    return failed("Could not change password", error);
  }
  await supabase.auth.signOut({ scope: "others" });
  return { ok: "Password changed. Other devices have been signed out." };
}

async function setStatus(table: "students" | "messages", allowed: readonly string[], form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = text(form, "id");
  const status = text(form, "status");
  if (!UUID.test(id) || !allowed.includes(status)) return { error: NOT_SAVED };
  const { data, error } = await createServerSupabase().from(table).update({ status }).eq("id", id).select("id");
  if (error) return failed(`Could not update ${table}`, error);
  refresh();
  return data.length ? {} : { error: GONE };
}

async function removeRow(table: "students" | "messages" | "posts", form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = text(form, "id");
  if (!UUID.test(id)) return { error: NOT_SAVED };
  const { error } = await createServerSupabase().from(table).delete().eq("id", id);
  if (error) return failed(`Could not delete from ${table}`, error);
  if (table === "posts") updateTag(POSTS_TAG);
  else refresh();
  return {};
}

export async function setStudentStatus(_: ActionState, form: FormData) {
  return setStatus("students", studentStatuses, form);
}
export async function setMessageStatus(_: ActionState, form: FormData) {
  return setStatus("messages", messageStatuses, form);
}
export async function deleteStudent(_: ActionState, form: FormData) {
  return removeRow("students", form);
}
export async function deleteMessage(_: ActionState, form: FormData) {
  return removeRow("messages", form);
}
export async function deletePost(_: ActionState, form: FormData) {
  return removeRow("posts", form);
}

/** Adds a tip or announcement, or saves changes to one when the form has an `id`. */
export async function savePost(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = text(form, "id");
  const post = {
    kind: text(form, "kind"),
    title: text(form, "title").trim(),
    body: text(form, "body").replace(/\r\n/g, "\n").trim(),
    published: form.get("published") === "on",
  };
  if (id && !UUID.test(id)) return { error: NOT_SAVED };
  if (post.kind !== "tip" && post.kind !== "announcement") return { error: "Choose tip or announcement." };
  if (post.title.length < 3 || post.title.length > 120) return { error: "The title must be 3 to 120 characters." };
  if (post.body.length < 3 || post.body.length > 2000) return { error: "The text must be 3 to 2000 characters." };

  const posts = createServerSupabase().from("posts");
  const { data, error } = await (id ? posts.update(post).eq("id", id) : posts.insert(post)).select("id");
  if (error) return failed("Could not save post", error);
  if (!data.length) return { error: GONE };
  updateTag(POSTS_TAG);
  if (id) redirect("/admin/updates");
  return { ok: post.published ? "Saved. It is now on the Tips & News page." : "Saved as a draft." };
}

export async function deleteGalleryPhoto(_: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  const id = text(form, "id");
  if (!UUID.test(id)) return { error: NOT_SAVED };
  const db = createServerSupabase();
  const { data, error } = await db.from("gallery_photos").select("path").eq("id", id).maybeSingle();
  if (error) return failed("Could not find photo", error);
  if (data) {
    // File first: if this fails, the photo stays listed so the admin can try again.
    const file = await db.storage.from(GALLERY_BUCKET).remove([data.path]);
    if (file.error) return failed("Could not delete photo file", file.error);
    const row = await db.from("gallery_photos").delete().eq("id", id);
    if (row.error) return failed("Could not delete photo", row.error);
  }
  updateTag(GALLERY_TAG);
  return {};
}
