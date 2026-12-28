# FICTION STUDIO — Production Deployment Checklist (Vercel + Supabase)

**Target Stack:** Next.js `16.5.3` on Vercel + Supabase (Auth, PostgreSQL, Storage)  
**Design / UI:** Preserved identically — no visual changes required.

---

## 1. Pre-Deployment Security Fixes (Apply After Approval)
- [ ] **Create `.gitignore` (HIGH — F-01)** so `.env.local`, `node_modules/`, and `.next/` are never committed to Git.
- [ ] **Remove legacy `adminSettings.pinCode` (MEDIUM — F-02)** from `public.site_content` and `defaultSiteContent.ts`.
- [ ] **Remove `image/svg+xml` from `fiction-media` `allowed_mime_types` (MEDIUM — F-03)** and add client-side file size/type validation in `MediaLibraryPanel.tsx`.
- [ ] *(Recommended)* Add HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) in `next.config.ts` (F-04).
- [ ] *(Recommended)* Require admin session check inside `app/api/youtube/route.ts` (F-05).
- [ ] *(Recommended)* Add a `safeHref()` URL validator for admin-editable external links (F-08).

---

## 2. Backup Verification
- [ ] Confirm latest code backup exists in `D:\ANTIGRAVITY\FICTION STUDIO WEBSITE\BACKUP\` (`fiction-studio-backup-v2.zip`).
- [ ] Confirm exported JSON content backup exists (`D:\ANTIGRAVITY\FICTION STUDIO WEBSITE\fiction-studio-content.json`).
- [ ] Export one fresh JSON backup from `/admin → Settings & Security → Export JSON Backup` right before production launch.

---

## 3. Supabase Production Configuration
- [ ] Confirm all migrations have been executed cleanly:
  - `supabase/migrations/001_fiction_studio_admin.sql`
  - `supabase/migrations/002_fix_table_grants.sql`
  - `supabase/migrations/003_tighten_storage_list_policy.sql`
- [ ] Verify RLS is **ENABLED** on all 4 tables (`admin_users`, `site_content`, `inquiries`, `media_assets`).
- [ ] Verify `public.admin_users` contains **only** authorized admin user(s) with `role = 'admin'`.
- [ ] Verify `fiction-media` bucket is **Public** (for serving direct URLs) and anonymous `list()` returns `[]`.
- [ ] **Auth URL Configuration** (`Supabase Dashboard → Authentication → URL Configuration`):
  - **Site URL:** `https://<your-vercel-domain>` (or custom domain)
  - **Redirect URLs:**
    - `https://<your-vercel-domain>/admin`
    - `https://<your-custom-domain>/admin` *(if using a custom domain)*
    - `http://localhost:3005/admin` *(for local development)*
- [ ] Disable public email signups if only you need admin access (`Authentication → Providers → Email / Signups` — toggle off **Allow new users to sign up**).

---

## 4. Vercel Environment Variables
Add these in **Vercel Project Settings → Environment Variables** (Production + Preview):

| Variable Name | Value | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<project-ref>.supabase.co` | Clean origin only (NO trailing `/rest/v1/` path) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `<your sb_publishable_... key>` | Safe for browser (protected by RLS) |

- [ ] **Never** add `SUPABASE_SERVICE_ROLE_KEY` or `sb_secret_...` to Vercel unless strictly required by a server-only route (this project does not need it).
- [ ] Confirm `.env.local` is **not** committed to GitHub.

---

## 5. Build & Local Verification
- [ ] `npx tsc --noEmit` exits with code `0`.
- [ ] `npm run build` completes cleanly with `0` errors.
- [ ] Confirm zero real secrets exist in `.next/static`.

---

## 6. Post-Deployment Smoke Test (On Live Domain)
- [ ] Homepage (`/`), `/services`, `/portfolio`, `/web-app`, `/buy`, `/vision`, `/contact` all return `200 OK` and render identically.
- [ ] Public images & uploaded Supabase Storage media URLs load cleanly in an incognito tab.
- [ ] `/admin` prompts for Supabase Email + Password login (no Local Mode screen).
- [ ] Authorized admin signs in cleanly and sees all 11 tabs (`Dashboard`, `Portfolio`, `Services & Pricing`, `Software Used`, `Websites & Apps`, `Buy Store`, `Homepage`, `Vision Page`, `Inquiries`, `Media Library`, `Settings & Security`).
- [ ] Submitting a test message on `/contact` saves to `public.inquiries` **before** opening WhatsApp, and appears in `/admin → Inquiries` after refresh.
- [ ] Delete the test inquiry row after confirming.
- [ ] Test editing one small field in `/admin`, clicking **Save Changes**, and refreshing `/` on another device (phone / incognito) to confirm live cloud sync works.
- [ ] Upload a small test image in **Media Library**, copy URL, open publicly, then delete the test image.
- [ ] Test YouTube auto-fetch in `/admin → Portfolio`.
- [ ] Test **Sign Out** returns cleanly to the login screen.

---

*Note: Do not run `vercel --prod` until F-01 (`.gitignore`), F-02 (`pinCode` cleanup), and F-03 (`image/svg+xml` removal) are approved and completed.*
