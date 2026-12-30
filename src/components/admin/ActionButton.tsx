"use client";

import { useActionState } from "react";
import type { ActionState } from "@/lib/admin/actions";
import { smallButton, type ButtonTone } from "./smallButton";

/** One button that runs a server action on one entry, with an optional "are you sure?" question. */
export function ActionButton({
  action,
  fields,
  label,
  about,
  tone,
  confirm,
}: {
  action: (state: ActionState, form: FormData) => Promise<ActionState>;
  fields: Record<string, string>;
  label: string;
  /** What the button acts on, for screen readers. */
  about: string;
  tone?: ButtonTone;
  confirm?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (confirm && !window.confirm(confirm)) event.preventDefault();
      }}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <button type="submit" disabled={pending} className={smallButton(tone)}>
        {pending ? "Working…" : label}
        <span className="sr-only">: {about}</span>
      </button>
      {state.error && (
        <p role="alert" className="mt-1 max-w-60 text-sm text-red-800">
          {state.error}
        </p>
      )}
    </form>
  );
}
