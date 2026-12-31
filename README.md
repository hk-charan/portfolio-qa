# Charan — Personal Portfolio & Admin CMS

A production-ready personal portfolio and integrated content management system built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase**, **Google Gemini AI**, and **Nodemailer**.

## Features

- **Public Portfolio**: Split editorial hero, About, categorized Technical Skills, Featured Projects with multi-image galleries, Experience timeline, Education, Certifications, Blog with Table of Contents, Contact form, and light/dark theme persistence.
- **Hidden Admin Entry**: Clicking Charan's name in the footer navigates to `/admin/login`.
- **Single-Admin CMS (`/admin`)**: Protected by Next.js `proxy.ts`, server-side `requireAdmin()`, and Supabase Row Level Security (RLS). Includes full CRUD for Profile, Skills, Projects, Experience, Education, Certifications, Blog (TipTap rich-text editor + Supabase Storage uploads), Social Links, Contact Details, Messages (with email retry), Resume, Chatbot Settings, SEO Metadata, Site Settings, and first-party Recharts Analytics.
- **AI Portfolio Assistant (`/api/chatbot`)**: Grounded strictly in published Supabase portfolio data via `@google/genai`, with rate limiting, prompt-injection guards, temporary browser-session history, and an admin enable/disable toggle.
- **Contact & Email (`/api/contact`)**: Zod-validated submissions persisted to Supabase first, followed by decoupled Nodemailer owner notification and visitor acknowledgement emails.

---

## 1. Local Setup

### Prerequisites
- Node.js 20+
- A Supabase project
- (Optional) Google Gemini API key
- (Optional) SMTP credentials (e.g. Gmail App Password, Resend SMTP, etc.)

### Install Dependencies
```bash
npm install
```

### Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only, never exposed to browser)
- `ADMIN_EMAIL` (your single authorized admin login email)
- `GEMINI_API_KEY` & `GEMINI_MODEL` (e.g. `gemini-3.5-flash-lite`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM`, `CONTACT_EMAIL`
- `NEXT_PUBLIC_SITE_URL`

---

## 2. Supabase Database & Auth Setup

1. Open your Supabase project → **SQL Editor**.
2. Run `supabase/migrations/001_initial_schema.sql` to create all 20 tables, indexes, and triggers.
3. Run `supabase/migrations/002_rls_and_storage.sql` to enable Row Level Security (RLS), public-published-only read policies, admin write policies, and the 5 storage buckets (`profile-images`, `project-images`, `blog-images`, `certifications`, `resume`).
4. (Optional) Run `supabase/seed.sql` to populate starter skill categories, default SEO routes, and editable placeholder profile/settings rows.
5. **Create Single Admin User**:
   - In Supabase Dashboard → **Authentication → Providers → Email**, disable **Allow new users to sign up** (or create your single user in **Authentication → Users → Add user**).
   - Optionally insert your admin email into `public.admin_users` for database-level allowlist enforcement:
     ```sql
     INSERT INTO public.admin_users (email) VALUES ('your-admin-email@example.com');
     ```

---

## 3. Running & Testing

```bash
# Development
npm run dev

# Typecheck, lint & production build
npx tsc --noEmit
npm run lint
npm run build

# End-to-end Playwright tests (install browsers first if needed: npx playwright install chromium)
npm run test:e2e
```

---

## 4. Vercel Deployment

1. Push this repository to GitHub/GitLab.
2. Import the project in **Vercel**.
3. Add all environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your production/custom domain).
4. In **Supabase → Authentication → URL Configuration**, add your Vercel production URL and custom domain to **Site URL** and **Redirect URLs**.
5. Deploy and sign in via the footer link (`/admin/login`) to customize your content.
