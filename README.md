# KVS Kabaddi Academy

Live site: https://kvsacademy.org (hosted on Netlify)

Website and admin panel for KVS Kabaddi Academy, Jodhpur. Built with Next.js, Tailwind CSS and Supabase.

## Set up

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. In Supabase, open **SQL Editor**, then run `supabase/schema.sql` once, followed by `supabase/admin.sql`.
   For the chat, also follow the steps below.
4. In Supabase, open **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**.
   The chat needs it on, but only after its sign-up hook is on (below).
5. Create an admin (below), then run `npm run dev` and open http://localhost:3000.

## Admins

The admin panel is at `/admin`. An admin needs a Supabase login **and** a row in the `admins` table.

**Create:** in **Authentication > Users**, choose **Add user > Create new user**, enter an email and a strong password,
and tick **Auto Confirm User**. Then run this in the SQL Editor:

```sql
insert into public.admins (user_id, name)
select id, 'Admin name' from auth.users where email = 'admin@example.com';
```

**Change:** admins change their own password at `/admin/account`. To change the name shown:

```sql
update public.admins set name = 'New name'
where user_id = (select id from auth.users where email = 'admin@example.com');
```

If a password is forgotten, or the email must change, delete the user in **Authentication > Users** and create it again.

**Remove:** this blocks access at once. Then delete the user in **Authentication > Users**.

```sql
delete from public.admins
where user_id = (select id from auth.users where email = 'admin@example.com');
```

## Chat

Students and parents chat at `/chat`; admins read and reply at `/admin/chats`. Do these steps in order, because
sign-ups must open last:

1. Check that every admin's email is a real inbox the academy controls. Supabase links a Google login to an existing
   account with the same email.
2. Run `supabase/chat.sql` in the SQL Editor.
3. In Google Cloud, open **Google Auth Platform**: fill in **Branding**, set **Audience** to External and publish the app.
   Under **Clients**, create a **Web application** with the origins `http://localhost:3000` and `https://kvsacademy.org`,
   and the callback URL shown in Supabase under **Authentication > Sign In / Providers > Google** as the redirect URI.
   Paste the client ID and secret into that Supabase page and turn Google on.
4. In **Authentication > Hooks**, set **Before User Created** to the Postgres function `public.only_google_signups`.
   Without it, anyone could also create an email and password account.
5. In **Authentication > URL Configuration**, set the Site URL to `https://kvsacademy.org` and add these redirect URLs:
   `https://kvsacademy.org/chat/auth/callback` and `http://localhost:3000/chat/auth/callback`.
6. Set `SUPABASE_PUBLISHABLE_KEY` and `SITE_URL` in `.env.local` and in Netlify (below).
7. Turn on **Allow new users to sign up**. Leave anonymous sign-ins off.

If the hook stops you from adding an admin in the dashboard, turn sign-ups off, then the hook, add the admin, and turn
them back on in the opposite order.

To delete someone's chat and details, delete their user in **Authentication > Users**.

## Netlify

In **Project configuration > Environment variables**, add these, then redeploy:

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | Same as in `.env.local` |
| `SUPABASE_SECRET_KEY` | Same as in `.env.local`. Mark it as secret. |
| `SUPABASE_PUBLISHABLE_KEY` | Same as in `.env.local` |
| `SITE_URL` | `https://kvsacademy.org` |

In **Domain management**, make `kvsacademy.org` the primary domain. Google sign-in must start and finish on the same
address, so it only works on `SITE_URL`, not on the `netlify.app` address.

## Where to edit content

| What | Where |
| --- | --- |
| Phone, address, email, hours, coach name | `src/config/site.ts` |
| Batches and fees | `src/content/batches.ts` |
| Achievements | `src/content/achievements.ts` |
| Built-in photos | `src/config/images.ts` |
| Tips, announcements, extra gallery photos | `/admin` |

Values in `[square brackets]` are placeholders and are marked on the site.

Only add photos to `public/images/academy` that everyone shown, or a parent for anyone under 18, has agreed to publish.
Original files belong in `client-photos`, which git ignores.
