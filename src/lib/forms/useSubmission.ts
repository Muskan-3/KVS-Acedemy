"use client";

import { useEffect, useRef, useState } from "react";
import type { SubmitMeta, SubmitResult } from "./submit";

/** Sends a form to its server action and tracks progress, the result and the spam checks. */
export function useSubmission() {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  /** Resolves to true only when the server confirms the data was saved. */
  async function send(action: (meta: SubmitMeta) => Promise<SubmitResult>): Promise<boolean> {
    setSubmitting(true);
    setResult(null);
    let outcome: SubmitResult;
    try {
      outcome = await action({ trap: trapRef.current?.value ?? "", elapsedMs: Date.now() - openedAt.current });
    } catch {
      outcome = {
        status: "error",
        message:
          "We couldn't reach the server, so we can't confirm your details were saved. Check your internet connection and try again.",
      };
    }
    setResult(outcome);
    setSubmitting(false);
    requestAnimationFrame(() => resultRef.current?.focus());
    return outcome.status === "sent";
  }

  return { result, clearResult: () => setResult(null), submitting, send, resultRef, trapRef };
}
