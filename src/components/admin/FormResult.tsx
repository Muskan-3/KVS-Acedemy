import type { ActionState } from "@/lib/admin/actions";
import { Notice } from "../ui/Notice";

export function FormResult({ state }: { state: ActionState }) {
  return (
    <div aria-live="polite">
      {state.error && <Notice tone="warning" title={state.error} />}
      {state.ok && <Notice title={state.ok} />}
    </div>
  );
}
