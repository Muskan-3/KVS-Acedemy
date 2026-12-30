import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createServerSupabase } from "./supabase/server";

export const POSTS_TAG = "posts";
export const GALLERY_TAG = "gallery";
export const GALLERY_BUCKET = "gallery";

export type PublicPost = { id: string; kind: "tip" | "announcement"; title: string; body: string; created_at: string };
export type GalleryUpload = { id: string; url: string; alt: string; width: number; height: number };

export function galleryUrl(path: string): string {
  return createServerSupabase().storage.from(GALLERY_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Published tips and announcements, newest first. Refreshed when an admin changes one. */
export async function getPublishedPosts(): Promise<PublicPost[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  try {
    const { data, error } = await createServerSupabase()
      .from("posts")
      .select("id, kind, title, body, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw new Error(error.message);
    cacheLife("hours");
    return data as PublicPost[];
  } catch (error) {
    return unavailable("posts", error);
  }
}

/** Photos uploaded in the admin panel, newest first. */
export async function getGalleryUploads(): Promise<GalleryUpload[]> {
  "use cache";
  cacheTag(GALLERY_TAG);
  try {
    const { data, error } = await createServerSupabase()
      .from("gallery_photos")
      .select("id, path, alt, width, height")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) throw new Error(error.message);
    cacheLife("hours");
    return data.map(({ path, ...photo }) => ({ ...photo, url: galleryUrl(path) }));
  } catch (error) {
    return unavailable("gallery photos", error);
  }
}

/** The public pages still work without the database; they try again a minute later. */
function unavailable(what: string, error: unknown): [] {
  cacheLife("minutes");
  console.error(`[content] Could not load ${what}:`, error instanceof Error ? error.message : error);
  return [];
}
