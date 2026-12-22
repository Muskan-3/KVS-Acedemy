import type { ContactRecord } from "./contact";
import type { RegistrationRecord } from "./registration";

export type SubmitResult = { status: "sent" } | { status: "unavailable" } | { status: "error"; message: string };

/**
 * No backend is connected yet, so nothing is sent and the forms show a
 * "coming soon" notice. To go live, save the record here (for example with a
 * Supabase insert) and return { status: "sent" }, or { status: "error" } on failure.
 */
export async function submitRegistration(record: RegistrationRecord): Promise<SubmitResult> {
  void record;
  return { status: "unavailable" };
}

export async function submitContactMessage(record: ContactRecord): Promise<SubmitResult> {
  void record;
  return { status: "unavailable" };
}
