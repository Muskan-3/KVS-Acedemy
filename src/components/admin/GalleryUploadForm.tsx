"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import type { ActionState } from "@/lib/admin/actions";
import { MAX_UPLOAD_MB } from "@/lib/admin/limits";
import { TextField } from "../forms/fields";
import { buttonClasses } from "../ui/ButtonLink";
import { FormResult } from "./FormResult";

export function GalleryUploadForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [alt, setAlt] = useState("");
  const [state, setState] = useState<ActionState>({});
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const photo = form.get("photo");
    if (photo instanceof File && photo.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setState({ error: `Choose a photo smaller than ${MAX_UPLOAD_MB} MB.` });
      return;
    }
    setPending(true);
    setState({});
    try {
      const response = await fetch("/admin/gallery/upload", { method: "POST", body: form });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        setState({ error: result.error ?? "The photo couldn't be uploaded. Please try again." });
      } else {
        setState({ ok: "Photo added to the gallery." });
        formRef.current?.reset();
        setAlt("");
        router.refresh();
      }
    } catch {
      setState({ error: "The photo couldn't be uploaded. Check your connection, or sign in again, and retry." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="photo" className="mb-2 block font-medium text-heading">
          Photo
        </label>
        <input
          id="photo"
          name="photo"
          type="file"
          required
          accept="image/jpeg,image/png,image/webp"
          aria-describedby="photo-hint"
          className="block w-full rounded-xl border border-dusk-900/50 bg-white p-2 text-dusk-900 file:mr-4 file:min-h-10 file:cursor-pointer file:rounded-full file:border-0 file:bg-sand-200 file:px-4 file:font-medium"
        />
        <p id="photo-hint" className="mt-2 text-sm text-body">
          JPG, PNG or WebP, up to {MAX_UPLOAD_MB} MB. It is resized and its location details are removed.
        </p>
      </div>
      <TextField
        id="alt"
        label="Description"
        required
        value={alt}
        onChange={setAlt}
        onBlur={() => {}}
        maxLength={200}
        hint="Read aloud to visitors who can't see the photo. Say what is happening; leave out children's names."
      />
      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-dusk-900/50 p-4 text-heading">
        <input type="checkbox" name="permission" required className="mt-0.5 size-5 shrink-0 accent-maroon-700" />
        Everyone in this photo has agreed to it being on the website, and a parent has agreed for anyone under 18.
      </label>
      <FormResult state={state} />
      <button type="submit" disabled={pending} className={buttonClasses("primary", "cursor-pointer disabled:opacity-60")}>
        {pending ? "Uploading…" : "Upload photo"}
      </button>
    </form>
  );
}
