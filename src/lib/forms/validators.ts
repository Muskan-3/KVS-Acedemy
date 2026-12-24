export type FormValues = Record<string, string | boolean>;
export type FormErrors<T extends FormValues> = Partial<Record<keyof T, string>>;

const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .'-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateName(value: string, label: string): string | undefined {
  const name = value.trim();
  if (!name) return `Please enter ${label}.`;
  if (name.length < 2) return "This name looks too short.";
  if (name.length > 80) return "Please keep the name under 80 characters.";
  if (!NAME_PATTERN.test(name)) return "Use letters only (spaces, dots, hyphens and apostrophes are fine).";
}

/** Returns the 10-digit Indian mobile number, or null if the input isn't one. */
export function normalizeIndianMobile(value: string): string | null {
  const compact = value.replace(/[\s()-]/g, "");
  const match = compact.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

export function validateMobile(value: string, label: string): string | undefined {
  if (!value.trim()) return `Please enter ${label}.`;
  if (!normalizeIndianMobile(value)) return "Enter a valid 10-digit Indian mobile number (you can add +91 at the start).";
}

export function validateOptionalEmail(value: string): string | undefined {
  const email = value.trim();
  if (email.length > 120) return "Please keep the email under 120 characters.";
  if (email && !EMAIL_PATTERN.test(email)) return "Enter a valid email address, or leave this empty.";
}

/** `today` is passed in so validation never reads the clock while rendering. */
export function validateDateOfBirth(value: string, today: Date): string | undefined {
  if (!value) return "Please enter the date of birth.";
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const dob = match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
  if (!dob || Number.isNaN(dob.getTime()) || dob.getMonth() !== Number(match?.[2]) - 1 || dob.getDate() !== Number(match?.[3])) {
    return "Enter a valid date.";
  }
  if (dob > today) return "Date of birth can't be in the future.";
  const age = ageOn(dob, today);
  if (age < 3) return "Please check the date of birth: the player looks younger than 3.";
  if (age > 100) return "Please check the year of birth.";
}

export function ageOn(dob: Date, today: Date): number {
  let age = today.getFullYear() - dob.getFullYear();
  const beforeBirthday =
    today.getMonth() < dob.getMonth() || (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate());
  if (beforeBirthday) age -= 1;
  return age;
}

export function validateLength(
  value: string,
  { label, min = 0, max }: { label: string; min?: number; max: number },
): string | undefined {
  const text = value.trim();
  if (min > 0 && !text) return `Please enter ${label}.`;
  if (text.length < min) return `Please add a little more detail (at least ${min} characters).`;
  if (text.length > max) return `Please keep this under ${max} characters.`;
}

export function validateChoice(value: string, allowed: readonly string[], message: string): string | undefined {
  if (!allowed.includes(value)) return message;
}

/**
 * Copies only the known fields out of untrusted input. Returns null if any is
 * missing, has the wrong type or is far longer than any field allows.
 */
export function readValues<T extends FormValues>(template: T, input: unknown): T | null {
  if (typeof input !== "object" || input === null) return null;
  const source = input as Record<string, unknown>;
  const values: FormValues = {};
  for (const key of Object.keys(template)) {
    const value = source[key];
    if (typeof value !== typeof template[key]) return null;
    if (typeof value === "string" && value.length > 5000) return null;
    values[key] = value as string | boolean;
  }
  return values as T;
}

/** Drops undefined entries so an empty object means "no errors". */
export function compact<T extends FormValues>(errors: FormErrors<T>): FormErrors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as FormErrors<T>;
}
