"use client";

import { batches } from "@/content/batches";
import {
  batchOptions,
  emptyRegistration,
  experienceOptions,
  genderOptions,
  MESSAGE_MAX,
  validateRegistration,
  type RegistrationValues,
} from "@/lib/forms/registration";
import { submitRegistration } from "@/lib/forms/submit";
import { useForm } from "@/lib/forms/useForm";
import { useSubmission } from "@/lib/forms/useSubmission";
import { buttonClasses } from "../ui/ButtonLink";
import { ContactActions } from "../ui/ContactActions";
import { Icon } from "../ui/Icon";
import { Notice } from "../ui/Notice";
import { CheckboxField, ErrorSummary, RadioGroupField, SelectField, SpamTrap, TextAreaField, TextField } from "./fields";

const P = "reg-";

const labels: Record<keyof RegistrationValues, string> = {
  studentName: "Student's name",
  dateOfBirth: "Date of birth",
  gender: "Gender",
  parentName: "Parent / guardian name",
  parentPhone: "Parent's phone",
  address: "Address",
  batch: "Batch",
  experience: "Experience",
  message: "Message",
  consent: "Parent consent",
};

export function RegistrationForm() {
  const form = useForm<RegistrationValues>(emptyRegistration, (v) => validateRegistration(v, new Date()));
  const { result, clearResult, submitting, send, resultRef, trapRef } = useSubmission();
  const { values: v } = form;

  const field = <K extends keyof RegistrationValues>(name: K) => ({
    id: `${P}${name}`,
    label: labels[name],
    error: form.errorFor(name),
    onBlur: () => form.blurField(name),
  });
  const update = <K extends keyof RegistrationValues>(name: K) => (value: RegistrationValues[K]) => {
    clearResult();
    form.setField(name, value);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) =>
    form.handleSubmit(event, async (values) => {
      const saved = await send((meta) => submitRegistration(values, meta));
      if (saved) form.reset();
    });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-8" aria-label="Player registration">
      <ErrorSummary errors={form.summary} idPrefix={P} labels={labels} summaryRef={form.summaryRef} />
      <SpamTrap inputRef={trapRef} />

      <fieldset className="space-y-6">
        <legend className="mb-4 font-display text-xl font-semibold text-accent">
          Player details
        </legend>
        <TextField
          {...field("studentName")}
          required
          value={v.studentName}
          onChange={update("studentName")}
          autoComplete="off"
          maxLength={80}
        />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            {...field("dateOfBirth")}
            required
            type="date"
            value={v.dateOfBirth}
            onChange={update("dateOfBirth")}
          />
          <SelectField
            {...field("experience")}
            required
            value={v.experience}
            onChange={update("experience")}
            options={experienceOptions}
          />
        </div>
        <RadioGroupField
          {...field("gender")}
          required
          value={v.gender}
          onChange={update("gender")}
          options={genderOptions}
        />
        {batches.length > 0 && (
          <SelectField
            {...field("batch")}
            required
            value={v.batch}
            onChange={update("batch")}
            options={batchOptions}
            placeholder="Choose a batch"
            hint="See the Batches page for details."
          />
        )}
      </fieldset>

      <fieldset className="space-y-6">
        <legend className="mb-4 font-display text-xl font-semibold text-accent">
          Parent / guardian
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            {...field("parentName")}
            required
            value={v.parentName}
            onChange={update("parentName")}
            autoComplete="name"
            maxLength={80}
          />
          <TextField
            {...field("parentPhone")}
            required
            type="tel"
            inputMode="tel"
            value={v.parentPhone}
            onChange={update("parentPhone")}
            autoComplete="tel"
            maxLength={16}
            hint="10-digit mobile number."
          />
        </div>
        <TextAreaField
          {...field("address")}
          required
          rows={3}
          value={v.address}
          onChange={update("address")}
          maxLength={300}
        />
        <TextAreaField
          {...field("message")}
          value={v.message}
          onChange={update("message")}
          maxLength={MESSAGE_MAX}
          hint="Anything the coach should know, such as injuries or health conditions."
        />
        <CheckboxField
          id={`${P}consent`}
          error={form.errorFor("consent")}
          checked={v.consent}
          onChange={update("consent")}
          onBlur={() => form.blurField("consent")}
        >
          I am the player&apos;s parent or guardian. I give consent for them to join training at the academy and
          confirm the details above are correct.
        </CheckboxField>
        <p className="text-sm text-body">
          Read{" "}
          <a href="#privacy" className="text-accent underline">
            how we use these details
          </a>
          .
        </p>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={submitting} className={buttonClasses("primary", "disabled:opacity-60")}>
          {submitting ? "Sending…" : "Submit registration"}
          <Icon name="arrowRight" className="size-5" />
        </button>
        <p className="text-sm text-body">
          Fields marked <span className="text-accent">*</span> are required.
        </p>
      </div>

      <div ref={resultRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {result?.status === "sent" && (
          <Notice title="Registration received">The academy will contact you on the phone number given.</Notice>
        )}
        {result?.status === "error" && (
          <Notice tone="warning" title="There was a problem with your registration">
            <p>{result.message}</p>
            <ContactActions className="mt-4" />
          </Notice>
        )}
      </div>
    </form>
  );
}
