"use client";

import Link from "next/link";
import { useState } from "react";
import { saveChatDetails } from "@/lib/chat/actions";
import { emptyChatDetails, validateChatDetails, type ChatDetails } from "@/lib/chat/details";
import { useForm } from "@/lib/forms/useForm";
import { CheckboxField, ErrorSummary, TextField } from "../forms/fields";
import { buttonClasses } from "../ui/ButtonLink";

const P = "chat-";
const labels: Record<keyof ChatDetails, string> = {
  parentName: "Parent / guardian name",
  studentName: "Student's name",
  age: "Student's age",
  phone: "Phone",
  consent: "Parent consent",
};

export function DetailsForm() {
  const form = useForm<ChatDetails>(emptyChatDetails, validateChatDetails);
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState("");

  const field = (name: Exclude<keyof ChatDetails, "consent">) => ({
    id: `${P}${name}`,
    label: labels[name],
    required: true,
    value: form.values[name],
    error: form.errorFor(name),
    onChange: (value: string) => form.setField(name, value),
    onBlur: () => form.blurField(name),
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    form.handleSubmit(event, async (values) => {
      setSaving(true);
      setProblem("");
      const result = await saveChatDetails(values).catch(() => ({
        error: "We couldn't reach the server. Check your internet connection and try again.",
      }));
      if (result.error) setProblem(result.error);
      setSaving(false);
    });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-label="Chat details">
      <ErrorSummary errors={form.summary} idPrefix={P} labels={labels} summaryRef={form.summaryRef} />
      <TextField {...field("parentName")} autoComplete="name" maxLength={80} />
      <TextField {...field("studentName")} autoComplete="off" maxLength={80} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField {...field("age")} inputMode="numeric" autoComplete="off" maxLength={3} hint="In years." />
        <TextField {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} hint="10-digit mobile number." />
      </div>
      <CheckboxField
        id={`${P}consent`}
        error={form.errorFor("consent")}
        checked={form.values.consent}
        onChange={(value) => form.setField("consent", value)}
        onBlur={() => form.blurField("consent")}
      >
        I am the student&apos;s parent or guardian. I agree to the student using this chat, and I understand that
        academy admins can read all chats.
      </CheckboxField>
      <p className="text-sm text-body">
        Read{" "}
        <Link href="/register#privacy" className="text-accent underline">
          how we use these details
        </Link>
        .
      </p>
      {problem && (
        <p role="alert" className="font-medium text-red-800">
          {problem}
        </p>
      )}
      <button type="submit" disabled={saving} className={buttonClasses("primary", "cursor-pointer disabled:opacity-60")}>
        {saving ? "Saving…" : "Start chatting"}
      </button>
    </form>
  );
}
