-- KVS Kabaddi Academy: admin panel, tips and announcements, gallery uploads.
-- Run after schema.sql, in Supabase: SQL Editor > New query > paste everything > Run.
-- It is safe to run more than once, and it does not change existing registrations or messages.

begin;

-- Who may use /admin. A login on its own is not enough: the user must also be listed here.
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  name       text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

-- Coach's tips and announcements, shown on the Tips & News page.
create table if not exists public.posts (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind       text not null check (kind in ('tip', 'announcement')),
  title      text not null check (char_length(title) between 3 and 120),
  body       text not null check (char_length(body) between 3 and 2000),
  published  boolean not null default true
);
create index if not exists posts_created_idx on public.posts (created_at desc);

-- Photos uploaded in the admin panel. The files are in the "gallery" storage bucket.
create table if not exists public.gallery_photos (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  path       text not null unique,
  alt        text not null check (char_length(alt) between 5 and 200),
  width      integer not null check (width > 0),
  height     integer not null check (height > 0)
);

-- Row Level Security with NO policies: the public roles get no rows at all.
alter table public.admins enable row level security;
alter table public.posts enable row level security;
alter table public.gallery_photos enable row level security;

-- Second lock: remove table permissions, then give the website's server only what it needs.
revoke all on table public.admins, public.posts, public.gallery_photos
  from public, anon, authenticated, service_role;

-- The website can check who is an admin but can never add one; that is done here in the SQL Editor.
grant select on table public.admins to service_role;
grant select, insert, update, delete on table public.posts to service_role;
grant select, insert, delete on table public.gallery_photos to service_role;

-- Approve, reject, mark as replied, delete.
grant update (status), delete on table public.students, public.messages to service_role;

-- Anyone with a photo's address can view it, but only the server can upload, list or delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 5242880, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

commit;
