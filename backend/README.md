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
