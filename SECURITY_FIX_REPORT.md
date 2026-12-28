# FICTION STUDIO — Security Fix & Hardening Report

**Date:** 2026-12-28  
**Project Root:** `d:\ANTIGRAVITY\FICTION STUDIO WEBSITE\GIVEN BY CHATGPT\fiction-studio-ui-phase1`  
**Stack:** Next.js `16.5.3` (Turbopack), React, TypeScript, Tailwind CSS, Supabase (Auth, PostgreSQL, Storage)  
**Scope:** Implemented fixes F-01, F-02, F-03, F-04, F-05, and F-08 from [SECURITY_AUDIT_REPORT.md](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/SECURITY_AUDIT_REPORT.md) with zero design, UI, layout, or feature changes. No deployment was performed, and `.env.local` was not modified.

---

## Summary of Completed Fixes

| ID | Issue | Status | Notes |
|---|---|---|---|
| **F-01** | Missing `.gitignore` | **FIXED (Code)** | Root `.gitignore` created excluding `.env`, `.env.local`, `.env.*.local`, `node_modules/`, `/.next/`, `/out/`, `/build/`, `*.tsbuildinfo`, `next-env.d.ts`, logs, OS files, and `.vercel`, while keeping `!.env.example`. *(No `.git` directory exists yet; verify with `git check-ignore .env.local` after `git init`.)* |
| **F-02** | Legacy `adminSettings.pinCode` (`"1234"`) & `pinEnabled` exposed | **FIXED (Code) / PENDING SQL (Live DB)** | Removed `pinCode` and `pinEnabled` from `defaultSiteContent.ts` and stripped them in `SiteContentContext.tsx` (`mergeWithDefaults`, `saveContent`, `migrateLocalToCloud`). Preserved `adminSettings.totalViewsLabel` and all other content. Source & `.next/static` scans show `0` hits. **Action required:** Run `supabase/migrations/004_security_hardening.sql` in Supabase SQL Editor to strip the keys from the live `public.site_content` row (`id = 'primary'`). |
| **F-03** | `image/svg+xml` allowed in public Storage bucket & weak upload validation | **FIXED (Code) / PENDING SQL (Live Bucket)** | Added `MAX_MEDIA_BYTES` (50 MB), explicit `ALLOWED_MIME_TYPES`, and `validateMediaFile()` in `MediaLibraryPanel.tsx` for both upload and replace flows (rejects `.svg`, `image/svg+xml`, unsupported MIME types, and oversized files; updates `<input accept>` allowlist). Removed `'image/svg+xml'` from `001_fiction_studio_admin.sql`. **Action required:** Run `supabase/migrations/004_security_hardening.sql` in Supabase SQL Editor to update `storage.buckets` (`fiction-media`). |
| **F-04** | Missing HTTP security headers | **FIXED & VERIFIED** | Added `headers()` in `next.config.ts` for `/(.*)`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`, `X-DNS-Prefetch-Control: on`. Verified live on `http://localhost:3005/`. |
| **F-05** | Unprotected `/api/youtube` route | **FIXED & VERIFIED** | Added per-IP sliding-window rate limiter (`20` requests / `60s`, periodic cleanup when map > 500 entries, `429` + `Retry-After` header), 500-char URL length cap, and `typeof === "string"` guards on oEmbed fields. Verified live (`400` invalid URL, `200` valid URL, `429` on burst past 20 requests). |
| **F-08** | Missing URL scheme validation on admin-editable links | **FIXED & VERIFIED** | Created reusable `safeHref()` in `lib/safeUrl.ts` allowing `https:`, `http:`, `mailto:`, `tel:`, relative `/`, and `#` while rejecting `javascript:`, `data:`, `vbscript:`, and protocol-relative `//`. Applied across `SiteFooter.tsx`, `ContactPageClient.tsx`, `WebAppPageClient.tsx`, `BuyStorePageClient.tsx`, `WebsitesSection.tsx`, and `AppStoreSection.tsx`. |

---

## Created & Modified Files

### Created
- `.gitignore` — Excludes secrets, dependencies, build artifacts, and local files; retains `.env.example`.
- `lib/safeUrl.ts` — Reusable `safeHref(raw, fallback)` URL sanitizer.
- `supabase/migrations/004_security_hardening.sql` — Non-destructive SQL migration for F-02 (strip `pinCode` / `pinEnabled`) and F-03 (remove `image/svg+xml` from `fiction-media` bucket).
- `SECURITY_FIX_REPORT.md` — This report.

### Modified
- `next.config.ts` — Added HTTP security headers (`F-04`).
- `app/api/youtube/route.ts` — Added per-IP sliding-window rate limiting, length cap, and oEmbed string guards (`F-05`).
- `app/data/defaultSiteContent.ts` — Removed `pinCode` and `pinEnabled` from `adminSettings` type and default object (`F-02`).
- `app/context/SiteContentContext.tsx` — Sanitized `adminSettings` to `{ totalViewsLabel }` on merge, save, and migration (`F-02`).
- `app/components/admin/MediaLibraryPanel.tsx` — Added strict MIME allowlist (no SVG), `.svg` extension block, 50 MB size validation for upload & replace, and explicit `<input accept>` attribute (`F-03`).
- `supabase/migrations/001_fiction_studio_admin.sql` — Removed `'image/svg+xml'` from bucket definition for fresh installs (`F-03`).
- `app/components/SiteFooter.tsx` — Wrapped editable social links with `safeHref()` (`F-08`).
- `app/components/ContactPageClient.tsx` — Wrapped editable social links with `safeHref()` (`F-08`).
- `app/components/WebAppPageClient.tsx` — Wrapped editable `item.url` links with `safeHref()` (`F-08`).
- `app/components/BuyStorePageClient.tsx` — Wrapped editable `item.demoUrl` and `item.downloadUrl` links with `safeHref()` (`F-08`).
- `app/components/WebsitesSection.tsx` — Wrapped editable `site.url` links with `safeHref()` (`F-08`).
- `app/components/AppStoreSection.tsx` — Wrapped editable `app.url` links with `safeHref()` (`F-08`).

---

## Required Database Changes (User Action in Supabase SQL Editor)

Assistant does not have direct SQL Editor write access. Run **`supabase/migrations/004_security_hardening.sql`** once in **Supabase Dashboard → SQL Editor**:

```sql
-- F-02: Remove legacy unused adminSettings.pinCode and adminSettings.pinEnabled
-- Preserves adminSettings.totalViewsLabel and ALL other website content intact.
update public.site_content
set data = (data #- '{adminSettings,pinCode}') #- '{adminSettings,pinEnabled}',
    updated_at = now()
where id = 'primary'
  and (
    data #> '{adminSettings,pinCode}' is not null
    or data #> '{adminSettings,pinEnabled}' is not null
  );

-- F-03: Remove image/svg+xml from fiction-media allowed_mime_types (prevents SVG XSS)
-- Preserves all existing uploaded media, 50 MB limit, and PNG/JPG/WebP/GIF/video types.
update storage.buckets
set allowed_mime_types = array[
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'video/mp4',
  'video/webm',
  'video/quicktime'
],
file_size_limit = 52428800
where id = 'fiction-media';
```

> **Note:** Both statements are non-destructive. Existing uploaded files, `adminSettings.totalViewsLabel`, portfolio projects, services, pricing, software, websites/apps, Buy Store items, and inquiries are untouched.

---

## Actual Test Results

### Executed & Passed
| Check | Evidence / Result | Status |
|---|---|---|
| TypeScript (`tsc --noEmit`) | Exit code `0` | **PASS** |
| Production build (`npm.cmd run build`) | Exit code `0`, `- Environments: .env.local`, all `12` routes compiled cleanly | **PASS** |
| Production server pages (`http://localhost:3005`) | `GET /` → `200`, `GET /admin` → `200` | **PASS** |
| HTTP security headers (`GET /`) | `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin`, `x-frame-options: DENY`, `permissions-policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`, `x-dns-prefetch-control: on` | **PASS** |
| `/api/youtube` invalid URL | `400 {"error":"Please paste a valid YouTube video or Shorts URL."}` | **PASS** |
| `/api/youtube` valid URL (`dQw4w9WgXcQ`) | `200` with `videoId`, `youtubeUrl`, `title`, `author`, `thumbnail` | **PASS** |
| `/api/youtube` rate limiting | 2 initial + 21 burst = 23 reqs → first `20` allowed (`200`/`400`), remaining `3` blocked with `429` and `Retry-After: 59` | **PASS** |
| Legacy PIN scan (source & `.next/static`) | `0` hits for `pinCode` / `pinEnabled` in source and build output | **PASS** |
| `safeHref()` validation unit check | `10/10` passed (`javascript:`, `data:`, `vbscript:`, `//evil.com` → `#`; `https:`, `http:`, `mailto:`, `tel:`, `/path`, `#hash` preserved) | **PASS** |
| `.gitignore` contents check | Exists; ignores `.env.local`, `.env`, `.env.*.local`, `node_modules/`, `/.next/`, keeps `!.env.example` | **PASS** |
| Anonymous DB/Storage isolation (live) | `media_assets` anon `SELECT`: `401`; `inquiries` anon `SELECT`: `401`; `storage` anon `list('images')`: `200 COUNT: 0` | **PASS** |
| Public `site_content` integrity (live) | `id = 'primary'` intact: `13` top-level keys, `hasInquiries: false`, `portfolioWorks: 8`, `servicesCatalog: 10`, `pricingPackages: 10×3`, `softwareTools: 12`, `digitalSolutions: 6`, `sourceCodes: 10`, `stats: 5` | **PASS** |

### Pre-Existing Failures (Reported Honestly — Untouched to Preserve Code/UI)
| Check | Result | Details |
|---|---|---|
| ESLint (`npm.cmd run lint`) | **EXIT `1`** (`35 problems: 7 errors, 28 warnings`) | All `7` errors are pre-existing `react-hooks/set-state-in-effect` rules in: `AdminDashboardClient.tsx` (lines 155, 164, 170), `QuoteModal.tsx` (line 53), `AdminAuthGate.tsx` (line 107), `MediaLibraryPanel.tsx` (line 117), and `SiteContentContext.tsx` (line 254). Remaining `28` are `@next/next/no-img-element`, unused variable (`HeroSection.tsx:12`, `SiteContentContext.tsx:288`), `exhaustive-deps` (`AdminDashboardClient.tsx:159`), and `postcss.config.mjs:1` warnings. Not refactored here to avoid altering behavior or UI during security hardening. |

### Pending / Requires User Action (Not Executed by Assistant)
| Check | Reason |
|---|---|
| Live DB `pinCode` / `pinEnabled` removal | Read-only probe confirmed live DB **currently still has** `ADMIN_SETTINGS_KEYS: ['pinCode', 'pinEnabled', 'totalViewsLabel']` (`HAS_PIN_CODE: true`, `HAS_PIN_ENABLED: true`). Run `004_security_hardening.sql` in Supabase SQL Editor, then re-check. |
| Storage bucket SVG rejection (server-side) | Takes effect once `004_security_hardening.sql` is executed in Supabase SQL Editor. |
| `git check-ignore .env.local` | `.git` directory does not exist yet (`HAS_GIT_DIR: false`). Verified `.gitignore` rules directly; run `git check-ignore -v .env.local` after `git init`. |
| Authenticated Admin Panel login & authorization | Requires user's Supabase admin password. Verify sign-in opens Dashboard and unauthorized emails are rejected. |
| Authenticated Media Library image & video upload, SVG block, preview, copy URL, delete & existing `1.97 MB` file check | Requires signed-in admin session in `/admin → Media Library`. Confirm existing `1.97 MB` image still opens publicly and test uploading a PNG/JPG, a small MP4, and rejecting an `.svg`. |

---

## Remaining Security Issues & Notes

- **F-02 & F-03 (Live DB / Bucket):** Pending execution of `supabase/migrations/004_security_hardening.sql` by the user in Supabase SQL Editor.
- **F-05 (Serverless Scaling Caveat):** The `/api/youtube` rate limiter uses in-memory storage per Node process. That works well for single-instance hosting; for high-traffic multi-instance serverless deployments (e.g. Vercel with many concurrent regions), consider adding Redis/Upstash rate limiting or requiring an authenticated admin session on `/api/youtube`.
- **F-06 (`NEXT_PUBLIC_SUPABASE_URL` Hygiene — Low):** `.env.local` has a path suffix on `NEXT_PUBLIC_SUPABASE_URL` (safely stripped to `.origin` by `lib/supabase/env.ts`). Set the clean origin (`https://<project-ref>.supabase.co`) when adding Vercel environment variables.
- **F-07 (`sb_secret_` in build output — Info / False Positive):** Confirmed to be `@supabase/supabase-js`'s own key-prefix helper (`startsWith("sb_publishable_") || startsWith("sb_secret_")`). Zero real secret keys exist in source or build output.
- **F-09 (Client-side `/admin` shell — Info):** `/admin` is statically rendered and gated in the browser by `AdminAuthGate.tsx`, while all private reads and writes are strictly enforced server-side by Supabase PostgreSQL & Storage RLS. Optional future enhancement: SSR middleware redirect.
- **F-10 (Public `inquiries` `INSERT` — Low):** No CAPTCHA or rate limiting yet on anonymous contact/quote submissions (DB length checks are active). Optional future enhancement: honeypot or Cloudflare Turnstile if spam occurs.
- **ESLint debt (Non-security):** 7 pre-existing `react-hooks/set-state-in-effect` errors documented above.
