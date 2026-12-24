"use client";

import { useEffect, useRef, useState } from "react";
import type { FormErrors, FormValues } from "./validators";

/**
 * Form state with validation that runs only in event handlers: errors show
 * after a field is left or after the first submit attempt, then update as the
 * user types.
 */
export function useForm<T extends FormValues>(initial: T, validate: (values: T) => FormErrors<T>) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [failedSubmits, setFailedSubmits] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (failedSubmits > 0) summaryRef.current?.focus();
  }, [failedSubmits]);

  function setField<K extends keyof T>(name: K, value: T[K]) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted || touched[name]) setErrors(validate(next));
  }

  function blurField(name: keyof T) {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  }

  function errorFor(name: keyof T): string | undefined {
    return attempted || touched[name] ? errors[name] : undefined;
  }

  /** Call from the form's onSubmit; runs `onValid` only when every field passes. */
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>, onValid: (values: T) => void | Promise<void>) {
    event.preventDefault();
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFailedSubmits((n) => n + 1);
      return;
    }
    await onValid(values);
  }

  function reset() {
    setValues(initial);
    setErrors({});
    setTouched({});
    setAttempted(false);
  }

  const summary = attempted ? (Object.entries(errors) as Array<[keyof T & string, string]>) : [];

  return { values, setField, blurField, errorFor, handleSubmit, reset, summary, summaryRef };
}
