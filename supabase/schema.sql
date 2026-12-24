-- KVS Kabaddi Academy: tables for the Register and Contact forms.
-- Run once in Supabase: SQL Editor > New query > paste everything > Run.

begin;

create table public.students (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  status         text not null default 'pending'
                 check (status in ('pending', 'approved', 'rejected')),
  student_name   text not null check (char_length(student_name) between 2 and 80),
  date_of_birth  date not null,
  gender         text not null check (gender in ('male', 'female', 'other')),
  parent_name    text not null check (char_length(parent_name) between 2 and 80),
  parent_phone   text not null check (parent_phone ~ '^[6-9][0-9]{9}$'),
  address        text not null check (char_length(address) between 10 and 300),
  -- Batch id from src/content/batches.ts, or 'not-sure'.
  batch          text not null check (char_length(batch) between 1 and 50),
  experience     text not null check (experience in ('none', 'casual', 'competitive')),
  message        text check (char_length(message) <= 500),
  parent_consent boolean not null check (parent_consent)
);

create table public.messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status     text not null default 'new'
             check (status in ('new', 'read', 'replied')),
  name       text not null check (char_length(name) between 2 and 80),
  phone      text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email      text check (char_length(email) <= 120),
  message    text not null check (char_length(message) between 10 and 1000)
);

-- Used by the "too many submissions from this phone number" check.
create index students_phone_created_idx on public.students (parent_phone, created_at desc);
create index messages_phone_created_idx on public.messages (phone, created_at desc);

-- Row Level Security with NO policies: the public roles get no rows at all.
alter table public.students enable row level security;
alter table public.messages enable row level security;

-- Second lock: remove the public roles' table permissions as well.
revoke all on table public.students, public.messages from public, anon, authenticated, service_role;

-- Only the website's server (secret key) may save rows, and read them for the
-- phone-number limit. The admin panel step will add what it needs.
grant select, insert on table public.students, public.messages to service_role;

commit;
