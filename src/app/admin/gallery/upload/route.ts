import { randomUUID } from "node:crypto";
import { revalidateTag } from "next/cache";
import sharp from "sharp";
import { getAdmin } from "@/lib/admin/auth";
import { MAX_UPLOAD_MB } from "@/lib/admin/limits";
import { GALLERY_BUCKET, GALLERY_TAG } from "@/lib/content";
import { createServerSupabase } from "@/lib/supabase/server";

const MAX_BYTES = MAX_UPLOAD_MB * 1024 * 1024;
const fail = (error: string, status = 400) => Response.json({ error }, { status });

/** A route instead of a server action, because server actions only accept 1 MB. */
export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return fail("Not allowed.", 403);
  if (!(await getAdmin())) return fail("You are signed out. Sign in and try again.", 401);
  // The extra 100 KB leaves room for the other form fields.
  const length = Number(request.headers.get("content-length"));
  if (!length || length > MAX_BYTES + 100_000) return fail(`Choose a photo smaller than ${MAX_UPLOAD_MB} MB.`, 413);

  const form = await request.formData().catch(() => null);
  const file = form?.get("photo");
  const alt = String(form?.get("alt") ?? "").trim();
  if (!(file instanceof File) || file.size === 0) return fail("Choose a photo.");
  if (file.size > MAX_BYTES) return fail(`Choose a photo smaller than ${MAX_UPLOAD_MB} MB.`, 413);
  if (alt.length < 5 || alt.length > 200) return fail("The description must be 5 to 200 characters.");
  if (form?.get("permission") !== "on") return fail("Confirm that you have permission to publish this photo.");

  let image;
  try {
    // Re-encoding removes location and camera details; rotate() first applies the camera's orientation.
    image = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 })
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });
  } catch {
    return fail("This file couldn't be read as a photo. Use a JPG, PNG or WebP file.");
  }

  const db = createServerSupabase();
  const path = `${randomUUID()}.jpg`;
  const stored = await db.storage.from(GALLERY_BUCKET).upload(path, image.data, { contentType: "image/jpeg" });
  if (stored.error) {
    console.error("[admin] Could not store photo:", stored.error.message);
    return fail("The photo couldn't be saved. Please try again.", 502);
  }
  const { error } = await db
    .from("gallery_photos")
    .insert({ path, alt, width: image.info.width, height: image.info.height });
  if (error) {
    console.error("[admin] Could not save photo details:", error.code, error.message);
    await db.storage.from(GALLERY_BUCKET).remove([path]);
    return fail("The photo couldn't be saved. Please try again.", 502);
  }
  revalidateTag(GALLERY_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
