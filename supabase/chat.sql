-- KVS Kabaddi Academy: live chat. Run after schema.sql and admin.sql. Safe to run again.
begin;

-- One row per student account = one conversation with the academy.
create table if not exists public.chat_users (
  user_id         uuid primary key references auth.users (id) on delete cascade,
  created_at      timestamptz not null default now(),
  parent_name     text not null check (char_length(parent_name) between 2 and 80),
  student_name    text not null check (char_length(student_name) between 2 and 80),
  student_age     smallint not null check (student_age between 3 and 100),
  phone           text not null check (phone ~ '^[6-9][0-9]{9}$'),
  parent_consent  boolean not null check (parent_consent),
  consent_at      timestamptz not null default now(),
  blocked         boolean not null default false,
  last_message_at timestamptz,
  unread_by_admin integer not null default 0,
  unread_by_user  integer not null default 0
);
create index if not exists chat_users_recent_idx on public.chat_users (last_message_at desc nulls last);

create table if not exists public.chat_messages (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.chat_users (user_id) on delete cascade,
  from_admin boolean not null,
  body       text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_user_idx on public.chat_messages (user_id, id desc);
create index if not exists chat_messages_rate_idx on public.chat_messages (user_id, created_at desc);

-- Is the caller listed in public.admins? Kept in a schema the API does not expose.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

-- Reading: your own conversation, or all of them for an admin.
-- Writing: nobody directly. All writes go through the functions below.
alter table public.chat_users enable row level security;
alter table public.chat_messages enable row level security;
revoke all on table public.chat_users, public.chat_messages from public, anon, authenticated, service_role;
grant select on table public.chat_users, public.chat_messages to authenticated;

drop policy if exists "Own conversation or admin" on public.chat_users;
create policy "Own conversation or admin" on public.chat_users for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));
drop policy if exists "Own messages or admin" on public.chat_messages;
create policy "Own messages or admin" on public.chat_messages for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_admin()));

-- STUDENT: save the details form. The user id always comes from the login, never from input.
create or replace function public.chat_register(
  p_parent_name text, p_student_name text, p_age integer, p_phone text, p_consent boolean
) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from auth.identities where user_id = auth.uid() and provider = 'google') then
    raise exception 'google_required';
  end if;
  if private.is_admin() then raise exception 'admin_account'; end if;
  insert into public.chat_users (user_id, parent_name, student_name, student_age, phone, parent_consent)
  values (auth.uid(), btrim(p_parent_name), btrim(p_student_name), p_age, p_phone, p_consent);
end $$;

-- STUDENT: send. At most 10 messages a minute and 100 a day.
create or replace function public.chat_send(p_body text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  is_blocked boolean;
  last_minute integer;
  last_day integer;
  new_id bigint;
begin
  -- The row lock makes simultaneous sends wait, so they can't slip past the limit.
  select blocked into is_blocked from public.chat_users where user_id = me for update;
  if not found then raise exception 'not_registered'; end if;
  if is_blocked then raise exception 'blocked'; end if;

  select count(*) filter (where created_at > clock_timestamp() - interval '1 minute'), count(*)
    into last_minute, last_day
    from public.chat_messages
    where user_id = me and not from_admin and created_at > clock_timestamp() - interval '1 day';
  if last_minute >= 10 or last_day >= 100 then raise exception 'rate_limited'; end if;

  insert into public.chat_messages (user_id, from_admin, body, created_at)
    values (me, false, btrim(p_body, E' \t\r\n'), clock_timestamp()) returning id into new_id;
  update public.chat_users
    set last_message_at = clock_timestamp(), unread_by_admin = unread_by_admin + 1 where user_id = me;
  return new_id;
end $$;

-- STUDENT: clear own unread count.
create or replace function public.chat_mark_read() returns void
language sql security definer set search_path = '' as $$
  update public.chat_users set unread_by_user = 0 where user_id = auth.uid() and unread_by_user > 0;
$$;

-- ADMIN: reply, clear unread count, block or unblock. Each one checks for an admin itself.
create or replace function public.chat_admin_reply(p_user uuid, p_body text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare new_id bigint;
begin
  if not private.is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  perform 1 from public.chat_users where user_id = p_user for update;
  if not found then raise exception 'not_found'; end if;
  insert into public.chat_messages (user_id, from_admin, body, created_at)
    values (p_user, true, btrim(p_body, E' \t\r\n'), clock_timestamp()) returning id into new_id;
  update public.chat_users
    set last_message_at = clock_timestamp(), unread_by_user = unread_by_user + 1 where user_id = p_user;
  return new_id;
end $$;

create or replace function public.chat_admin_mark_read(p_user uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  update public.chat_users set unread_by_admin = 0 where user_id = p_user and unread_by_admin > 0;
end $$;

create or replace function public.chat_admin_set_blocked(p_user uuid, p_blocked boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise exception 'not_admin' using errcode = '42501'; end if;
  update public.chat_users set blocked = p_blocked where user_id = p_user;
  if not found then raise exception 'not_found'; end if;
end $$;

revoke all on function
  public.chat_register(text, text, integer, text, boolean), public.chat_send(text), public.chat_mark_read(),
  public.chat_admin_reply(uuid, text), public.chat_admin_mark_read(uuid), public.chat_admin_set_blocked(uuid, boolean)
  from public, anon, authenticated, service_role;
grant execute on function
  public.chat_register(text, text, integer, text, boolean), public.chat_send(text), public.chat_mark_read(),
  public.chat_admin_reply(uuid, text), public.chat_admin_mark_read(uuid), public.chat_admin_set_blocked(uuid, boolean)
  to authenticated;

-- Sign-up hook: only Google accounts may be created (switched on in the dashboard, see the README).
create or replace function public.only_google_signups(event jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select case when event->'user'->'app_metadata'->>'provider' = 'google' then '{}'::jsonb
    else '{"error": {"http_code": 403, "message": "Please sign in with Google."}}'::jsonb end;
$$;
revoke all on function public.only_google_signups(jsonb) from public, anon, authenticated, service_role;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.only_google_signups(jsonb) to supabase_auth_admin;

-- Live updates. Realtime applies the read policies above to each subscriber.
do $$
declare t text;
begin
  foreach t in array array['chat_users', 'chat_messages'] loop
    if not exists (select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = t) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;

commit;
