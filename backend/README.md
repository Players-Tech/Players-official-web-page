# PLAYERS API

Modular Node.js, Express, TypeScript, Supabase, and Resend API for the PLAYERS website.

## Run locally

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The health endpoints are:

- `GET /api/health`
- `GET /api/ready`

Never commit `.env`, Supabase service-role keys, Resend keys, or Turnstile secrets.

## Database setup

Run `supabase/001_create_enquiries.sql` in the Supabase SQL Editor before submitting enquiries.

Run `supabase/002_create_admin_roles.sql` after the enquiry migration.

Run `supabase/003_create_projects.sql` to enable public and admin portfolio management. This creates a role table and leaves new users at `staff` by default.

Promote a specific account in SQL only after Supabase Auth has created the user:

```sql
update public.profiles set role = 'admin' where email = 'your-admin@example.com';
```

Verify the database and API locally:

```bash
npm run check:supabase
npm run test
```

The API smoke test verifies the health route, readiness route, unauthorized admin access, and 404 handling.

The public project endpoint is `GET /api/projects`. Admin project endpoints require a valid Supabase bearer access token and an `admin` profile role.
