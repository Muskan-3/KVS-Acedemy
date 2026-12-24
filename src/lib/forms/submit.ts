"use server";

import { createServerSupabase } from "../supabase/server";
import { emptyContact, toContactRecord, validateContact, type ContactValues } from "./contact";
import { emptyRegistration, toRegistrationRecord, validateRegistration, type RegistrationValues } from "./registration";
import { checkSpam } from "./spam";
import { readValues } from "./validators";

export type SubmitResult = { status: "sent" } | { status: "error"; message: string };
/** `trap` is the hidden field people never see; `elapsedMs` is how long the form was open. */
export type SubmitMeta = { trap: string; elapsedMs: number };

const PHONE_LIMIT_PER_DAY = 5;
const DAY_MS = 24 * 60 * 60_000;
const TIMEOUT_MS = 10_000;

const NOT_CONFIRMED =
  "We couldn't confirm that your details were saved. They are still in the form: please try again in a moment, or contact the academy directly.";

// These functions can be called by anyone with a hand-made request, so the
// arguments are re-checked here whatever the browser already validated.

export async function submitRegistration(input: RegistrationValues, meta: SubmitMeta): Promise<SubmitResult> {
  const values = readValues(emptyRegistration, input);
  if (!values) return failed("The form data was not valid. Please reload the page and try again.");
  const problem = firstError(validateRegistration(values, new Date())) ?? (await checkSpam(meta));
  if (problem) return failed(problem);

  const record = toRegistrationRecord(values);
  return save("students", record, "parent_phone", record.parent_phone);
}

export async function submitContactMessage(input: ContactValues, meta: SubmitMeta): Promise<SubmitResult> {
  const values = readValues(emptyContact, input);
  if (!values) return failed("The form data was not valid. Please reload the page and try again.");
  const problem = firstError(validateContact(values)) ?? (await checkSpam(meta));
  if (problem) return failed(problem);

  const record = toContactRecord(values);
  return save("messages", record, "phone", record.phone);
}

function failed(message: string): SubmitResult {
  return { status: "error", message };
}

function firstError(errors: Record<string, string | undefined>): string | undefined {
  return Object.values(errors)[0];
}

/** Returns "sent" only after the database confirms the insert. */
async function save(
  table: "students" | "messages",
  record: Record<string, unknown>,
  phoneColumn: string,
  phone: string | null,
): Promise<SubmitResult> {
  try {
    const supabase = createServerSupabase();
    const signal = AbortSignal.timeout(TIMEOUT_MS);

    const recent = await supabase
      .from(table)
      .select("id")
      .eq(phoneColumn, phone)
      .gte("created_at", new Date(Date.now() - DAY_MS).toISOString())
      .limit(PHONE_LIMIT_PER_DAY)
      .abortSignal(signal);
    if (recent.error) return databaseError(table, recent.error);
    if (recent.data.length >= PHONE_LIMIT_PER_DAY) {
      return failed("This phone number has been used too many times today, so this was not saved. Please try again tomorrow or contact the academy directly.");
    }

    const { error } = await supabase.from(table).insert(record).abortSignal(signal);
    return error ? databaseError(table, error) : { status: "sent" };
  } catch (error) {
    return databaseError(table, { message: error instanceof Error ? error.message : "Unknown error" });
  }
}

/** Logs the cause for the site owner, without the row contents (`details` can include personal data). */
function databaseError(table: string, error: { code?: string; message: string }): SubmitResult {
  console.error(`[forms] Could not save to "${table}":`, error.code ?? "", error.message);
  return failed(NOT_CONFIRMED);
}
