"use client";

import { useActionState, useState } from "react";
import { signIn } from "@/lib/admin/actions";
import { TextField } from "../forms/fields";
import { buttonClasses } from "../ui/ButtonLink";
import { FormResult } from "./FormResult";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, {});
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <form action={action} className="space-y-5">
      <TextField id="email" label="Email" type="email" autoComplete="username" required value={email} onChange={setEmail} onBlur={() => {}} />
      <TextField id="password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={setPassword} onBlur={() => {}} />
      <FormResult state={state} />
      <button type="submit" disabled={pending} className={buttonClasses("primary", "w-full cursor-pointer disabled:opacity-60")}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
