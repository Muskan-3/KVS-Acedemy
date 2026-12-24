"use client";

import {
  CONTACT_MESSAGE_MAX,
  emptyContact,
  validateContact,
  type ContactValues,
} from "@/lib/forms/contact";
import { submitContactMessage } from "@/lib/forms/submit";
import { useForm } from "@/lib/forms/useForm";
import { useSubmission } from "@/lib/forms/useSubmission";
import { buttonClasses } from "../ui/ButtonLink";
import { Icon } from "../ui/Icon";
import { Notice } from "../ui/Notice";
import { ErrorSummary, SpamTrap, TextAreaField, TextField } from "./fields";

const P = "contact-";

const labels: Record<keyof ContactValues, string> = {
  name: "Your name",
  phone: "Phone number",
  email: "Email",
  message: "Message",
};

export function ContactForm() {
  const form = useForm<ContactValues>(emptyContact, validateContact);
  const { result, clearResult, submitting, send, resultRef, trapRef } = useSubmission();
  const { values: v } = form;

  const field = (name: keyof ContactValues) => ({
    id: `${P}${name}`,
    label: labels[name],
    error: form.errorFor(name),
    value: v[name],
    onBlur: () => form.blurField(name),
    onChange: (value: string) => {
      clearResult();
      form.setField(name, value);
    },
  });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    form.handleSubmit(event, async (values) => {
      const saved = await send((meta) => submitContactMessage(values, meta));
      if (saved) form.reset();
    });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-label="Contact form">
      <ErrorSummary errors={form.summary} idPrefix={P} labels={labels} summaryRef={form.summaryRef} />
      <SpamTrap inputRef={trapRef} />
      <TextField {...field("name")} required autoComplete="name" maxLength={80} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField {...field("phone")} required type="tel" inputMode="tel" autoComplete="tel" maxLength={16} />
        <TextField {...field("email")} type="email" inputMode="email" autoComplete="email" maxLength={120} />
      </div>
      <TextAreaField {...field("message")} required rows={5} maxLength={CONTACT_MESSAGE_MAX} />

      <button type="submit" disabled={submitting} className={buttonClasses("primary", "w-full sm:w-auto disabled:opacity-60")}>
        {submitting ? "Sending…" : "Send message"}
        <Icon name="arrowRight" className="size-5" />
      </button>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {result?.status === "sent" && <Notice title="Message sent">The academy will get back to you soon.</Notice>}
        {result?.status === "error" && (
          <Notice tone="warning" title="There was a problem sending your message">
            {result.message}
          </Notice>
        )}
      </div>
    </form>
  );
}
