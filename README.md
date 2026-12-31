This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Supabase authentication

HUSH uses Supabase Auth for email/password sign-in. Student self-registration accepts any email address; new accounts always receive the `student` role. Counselor and administrator roles can only be assigned by an administrator. Counselors can see only students assigned to them, while students can see only their own profile and assigned counselor. Row-level security enforces these rules in the database.

1. Create a Supabase project and copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the project's API settings. Never use a service-role key in the app.
3. Run [`supabase/migrations/20261231153000_student_auth_and_roles.sql`](./supabase/migrations/20261231153000_student_auth_and_roles.sql) in the Supabase SQL Editor.
4. In Supabase Auth settings, require email confirmation and set the minimum password length to eight characters. In URL Configuration, set the site URL and allow the local and deployed `/auth/confirm` URLs. Set the **Confirm signup** email template link to:

   ```text
   {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=signup
   ```

5. Start the app with `npm run dev`. Register the first admin account as a student, then use its profile UUID in the SQL Editor to bootstrap the first administrator:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = 'AUTH_USER_UUID';
   ```

   After that, administrators can promote counselor accounts and assign counselors from `/admin`.

The prototype stores only a display name, role, and counselor assignment. It does not store journal entries or counseling notes. Configure and review Supabase Auth, email verification, database backups, and safeguarding procedures before using this with real students.
