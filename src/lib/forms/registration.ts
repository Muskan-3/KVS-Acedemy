import { isPlaceholder, stripPlaceholder } from "@/config/site";
import { batches } from "@/content/batches";
import {
  compact,
  normalizeIndianMobile,
  validateChoice,
  validateDateOfBirth,
  validateLength,
  validateMobile,
  validateName,
  type FormErrors,
} from "./validators";

export type RegistrationValues = {
  studentName: string;
  dateOfBirth: string;
  gender: string;
  parentName: string;
  parentPhone: string;
  address: string;
  batch: string;
  experience: string;
  message: string;
  consent: boolean;
};

export const NOT_SURE_BATCH = "not-sure";

export const emptyRegistration: RegistrationValues = {
  studentName: "",
  dateOfBirth: "",
  gender: "",
  parentName: "",
  parentPhone: "",
  address: "",
  // The form asks for a batch only when there are batches to choose from.
  batch: batches.length > 0 ? "" : NOT_SURE_BATCH,
  experience: "",
  message: "",
  consent: false,
};

export const genderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other / prefer not to say" },
] as const;

export const experienceOptions = [
  { value: "none", label: "New to kabaddi" },
  { value: "casual", label: "Played at school or in the neighbourhood" },
  { value: "competitive", label: "Played in tournaments (district level or above)" },
] as const;

export const batchOptions = [
  ...batches.map((b) => ({
    value: b.id,
    label: isPlaceholder(b.name)
      ? `${stripPlaceholder(b.name)} (details to be confirmed)`
      : `${b.name}${isPlaceholder(b.ageGroup) ? "" : ` – ${b.ageGroup}`}`,
  })),
  { value: NOT_SURE_BATCH, label: "Not sure yet: please advise me" },
];

export const MESSAGE_MAX = 500;

export function validateRegistration(v: RegistrationValues, today: Date): FormErrors<RegistrationValues> {
  return compact<RegistrationValues>({
    studentName: validateName(v.studentName, "the student's name"),
    dateOfBirth: validateDateOfBirth(v.dateOfBirth, today),
    gender: validateChoice(v.gender, genderOptions.map((o) => o.value), "Please choose a gender option."),
    parentName: validateName(v.parentName, "the parent or guardian's name"),
    parentPhone: validateMobile(v.parentPhone, "the parent's phone number"),
    address: validateLength(v.address, { label: "the address", min: 10, max: 300 }),
    batch: validateChoice(v.batch, batchOptions.map((o) => o.value), "Please choose a batch."),
    experience: validateChoice(v.experience, experienceOptions.map((o) => o.value), "Please choose the player's experience."),
    message: validateLength(v.message, { label: "a message", max: MESSAGE_MAX }),
    consent: v.consent ? undefined : "A parent or guardian must give consent to register.",
  });
}

/** Cleaned-up data, ready to save as a row in the Supabase "students" table. */
export function toRegistrationRecord(v: RegistrationValues) {
  return {
    student_name: v.studentName.trim(),
    date_of_birth: v.dateOfBirth,
    gender: v.gender,
    parent_name: v.parentName.trim(),
    parent_phone: normalizeIndianMobile(v.parentPhone),
    address: v.address.trim(),
    batch: v.batch,
    experience: v.experience,
    message: v.message.trim() || null,
    parent_consent: v.consent,
  };
}

export type RegistrationRecord = ReturnType<typeof toRegistrationRecord>;
