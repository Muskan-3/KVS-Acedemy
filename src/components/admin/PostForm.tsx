"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { savePost, type ActionState } from "@/lib/admin/actions";
import type { Post } from "@/lib/admin/data";
import { SelectField, TextAreaField, TextField } from "../forms/fields";
import { buttonClasses } from "../ui/ButtonLink";
import { FormResult } from "./FormResult";

const kinds = [
  { value: "announcement", label: "Announcement" },
  { value: "tip", label: "Coach's tip" },
];

export function PostForm({ post }: { post?: Post }) {
  const initial = {
    kind: post?.kind ?? "announcement",
    title: post?.title ?? "",
    body: post?.body ?? "",
    published: post?.published ?? true,
  };
  const [values, setValues] = useState(initial);
  const [state, action, pending] = useActionState(async (previous: ActionState, form: FormData) => {
    const result = await savePost(previous, form);
    if (result.ok) setValues(initial);
    return result;
  }, {});
  const field = (id: "kind" | "title" | "body") => ({
    id,
    required: true,
    value: values[id],
    onChange: (value: string) => setValues((v) => ({ ...v, [id]: value })),
    onBlur: () => {},
  });
  return (
    <form action={action} className="space-y-5">
      {post && <input type="hidden" name="id" value={post.id} />}
      <SelectField {...field("kind")} label="Type" options={kinds} />
      <TextField {...field("title")} label="Title" maxLength={120} />
      <TextAreaField {...field("body")} label="Text" rows={5} maxLength={2000} />
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-heading">
        <input
          type="checkbox"
          name="published"
          checked={values.published}
          onChange={(e) => setValues((v) => ({ ...v, published: e.target.checked }))}
          className="size-5 accent-maroon-700"
        />
        Show on the website
      </label>
      <FormResult state={state} />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={buttonClasses("primary", "cursor-pointer disabled:opacity-60")}>
          {pending ? "Saving…" : post ? "Save changes" : "Add"}
        </button>
        {post && (
          <Link href="/admin/updates" className="py-2 text-accent underline">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
