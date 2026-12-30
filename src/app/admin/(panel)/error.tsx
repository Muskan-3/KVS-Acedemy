"use client";

import { buttonClasses } from "@/components/ui/ButtonLink";
import { Notice } from "@/components/ui/Notice";

export default function PanelError() {
  return (
    <Notice tone="warning" title="This page couldn't be loaded">
      <p>
        Check your internet connection and try again. If the panel has never worked, make sure supabase/admin.sql has
        been run in Supabase. The exact error is in the server log.
      </p>
      <button type="button" onClick={() => window.location.reload()} className={buttonClasses("primary", "mt-4 cursor-pointer")}>
        Try again
      </button>
    </Notice>
  );
}
