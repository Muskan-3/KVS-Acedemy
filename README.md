# KVS Kabaddi Academy

Live site: https://kvs-acedemy.onrender.com

Website and admin panel for KVS Kabaddi Academy, Jodhpur. Built with Next.js, Tailwind CSS and Supabase.

## Set up

1. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in both values.
3. In Supabase, open **SQL Editor**, then run `supabase/schema.sql` once, followed by `supabase/admin.sql`.
4. In Supabase, open **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**.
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
