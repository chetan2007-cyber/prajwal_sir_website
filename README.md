# Dawn Clearing — Online Practice Sanctuary

A calm, production-ready online care website built for **[PLACEHOLDER: FULL NAME]** with Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber, GSAP, Web Audio synthesis, and Supabase (Postgres + Auth + Row Level Security).

> **Important:** This practice is **online-only** and **not an emergency or crisis service**. In India, immediate 24/7 support is available via **Tele-MANAS at `14416`** (or `1-800-891-4416`).

---

## 1. Local Setup

### Prerequisites
- Node.js `20+` (verified with `v24.14.0`)
- npm `10+`
- A Supabase project (optional for UI preview; required for live Auth, database persistence, and RLS)

### Install & Run
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open `http://localhost:3000`.

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your real project values. **Never commit `.env.local` or secret keys.**

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Base URL used for Auth verification/reset redirect links (e.g. `https://your-site.vercel.app`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Your Supabase project URL (`https://<project-ref>.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase `anon` / publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | Used strictly on the server for DPDP self-service account deletion (`auth.admin.deleteUser`). Never expose to the browser. |
| `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH` | Public | `"true"` to show Google OAuth sign-in buttons, `"false"` otherwise |
| `UPSTASH_REDIS_REST_URL` | **Server-only** | Optional Upstash Redis URL for distributed rate limiting in production |
| `UPSTASH_REDIS_REST_TOKEN` | **Server-only** | Optional Upstash Redis REST token |

---

## 3. Database Migrations (Supabase Postgres + RLS)

Run the SQL migration in `supabase/migrations/001_initial_schema.sql` using either:

### Option A — Supabase Dashboard SQL Editor
1. Open your Supabase project → **SQL Editor**.
2. Paste the full contents of `supabase/migrations/001_initial_schema.sql` and run it.

### Option B — Supabase CLI
```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

### What the migration enforces
- `ENABLE` and `FORCE ROW LEVEL SECURITY` on `profiles`, `session_requests`, and `contact_messages`.
- Users can read, update, and delete **only their own** `profiles` and `session_requests` (`user_id = auth.uid()`).
- Privilege escalation trigger (`prevent_role_escalation`) blocks non-`service_role` updates to `profiles.role`.
- Minimum data only: no medical history is stored at sign-up or in `profiles`.

---

## 4. How to Make an Admin (Practitioner Account)

Public sign-ups always default to `role = 'user'`. To promote the practitioner's account to `admin`:

1. Have the practitioner sign up normally via `/signup` and verify their email.
2. In the **Supabase Dashboard → SQL Editor** (running as postgres/service role), run:
   ```sql
   update public.profiles
   set role = 'admin'
   where email = 'practitioner@example.com';
   ```
3. The next login will verify `role = 'admin'` on the server and unlock `/admin`.

---

## 5. Testing & Quality Checks

```bash
# Type check, ESLint, and production build
npm run typecheck
npm run lint
npm run build

# Unit & authorization/RLS isolation tests (Vitest)
npm run test

# End-to-end & axe WCAG 2.1 AA tests across Chromium, Firefox, WebKit (360, 768, 1440px)
npm run test:e2e
```

### Staging Load Test (k6)
A k6 script targeting **500 concurrent virtual users held for 5 minutes** (`http_req_failed < 1%`, `p95 < 2000ms`) is located at `tests/load/k6-staging.js`.
- **Check hosting & Supabase limits first:** Free tiers (Vercel Hobby and Supabase Free) enforce lower concurrent connection/rate limits and Fair Use policies; running 500 concurrent VUs may trigger `429`/connection throttling or require a paid Pro tier + Upstash Redis rate-limit store. Always run against a **staging** URL with explicit permission.

---

## 6. Deploying to Vercel

1. Push your feature branch and open a Pull Request to `main`.
2. Connect the GitHub repository in **Vercel** (`New Project`).
3. Add all environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. In **Supabase → Authentication → URL Configuration**, add your Vercel deployment URL and `https://<your-domain>/auth/callback` to **Redirect URLs**.
5. Deploy and verify `/`, `/request-session`, `/login`, `/dashboard`, and `/admin`.
