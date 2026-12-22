import {
  compact,
  normalizeIndianMobile,
  validateLength,
  validateMobile,
  validateName,
  validateOptionalEmail,
  type FormErrors,
} from "./validators";

export type ContactValues = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

export const emptyContact: ContactValues = { name: "", phone: "", email: "", message: "" };

export const CONTACT_MESSAGE_MAX = 1000;

export function validateContact(v: ContactValues): FormErrors<ContactValues> {
  return compact<ContactValues>({
    name: validateName(v.name, "your name"),
    phone: validateMobile(v.phone, "your phone number"),
    email: validateOptionalEmail(v.email),
    message: validateLength(v.message, { label: "your message", min: 10, max: CONTACT_MESSAGE_MAX }),
  });
}

/** Cleaned-up data, ready to save (e.g. as a Supabase row) once a backend exists. */
export function toContactRecord(v: ContactValues) {
  return {
    name: v.name.trim(),
    phone: normalizeIndianMobile(v.phone),
    email: v.email.trim() || null,
    message: v.message.trim(),
  };
}

export type ContactRecord = ReturnType<typeof toContactRecord>;
