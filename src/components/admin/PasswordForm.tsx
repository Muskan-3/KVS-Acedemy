"use client";

import { useActionState, useState } from "react";
import { changePassword } from "@/lib/admin/actions";
import { TextField } from "../forms/fields";
import { buttonClasses } from "../ui/ButtonLink";
import { FormResult } from "./FormResult";

const empty = { "current-password": "", "new-password": "", "repeat-password": "" };

export function PasswordForm() {
  const [values, setValues] = useState(empty);
  const [state, action, pending] = useActionState(async (previous: Awaited<ReturnType<typeof changePassword>>, form: FormData) => {
    const result = await changePassword(previous, form);
    if (result.ok) setValues(empty);
    return result;
  }, {});
  const field = (id: keyof typeof empty) => ({
    id,
    type: "password" as const,
    required: true,
    value: values[id],
    onChange: (value: string) => setValues((v) => ({ ...v, [id]: value })),
    onBlur: () => {},
  });
  return (
    <form action={action} className="max-w-md space-y-5">
      <TextField {...field("current-password")} label="Current password" autoComplete="current-password" />
      <TextField {...field("new-password")} label="New password" autoComplete="new-password" hint="At least 10 characters." />
      <TextField {...field("repeat-password")} label="Repeat new password" autoComplete="new-password" />
      <FormResult state={state} />
      <button type="submit" disabled={pending} className={buttonClasses("primary", "cursor-pointer disabled:opacity-60")}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
