import { compact, validateMobile, validateName, type FormErrors } from "../forms/validators";

export type ChatDetails = { parentName: string; studentName: string; age: string; phone: string; consent: boolean };

export const emptyChatDetails: ChatDetails = { parentName: "", studentName: "", age: "", phone: "", consent: false };

function validateAge(value: string): string | undefined {
  const age = value.trim();
  if (!age) return "Please enter the student's age.";
  if (!/^\d{1,3}$/.test(age)) return "Enter the age in years, using numbers only.";
  if (Number(age) < 3 || Number(age) > 100) return "Please check the age: it must be between 3 and 100.";
}

export function validateChatDetails(v: ChatDetails): FormErrors<ChatDetails> {
  return compact<ChatDetails>({
    parentName: validateName(v.parentName, "the parent or guardian's name"),
    studentName: validateName(v.studentName, "the student's name"),
    age: validateAge(v.age),
    phone: validateMobile(v.phone, "a phone number"),
    consent: v.consent ? undefined : "A parent or guardian must give consent to use the chat.",
  });
}
