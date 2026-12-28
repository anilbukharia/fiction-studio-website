# FICTION STUDIO — Final Production Security Audit Report

**Audit Date:** 2026-12-28  
**Project Root:** `d:\ANTIGRAVITY\FICTION STUDIO WEBSITE\GIVEN BY CHATGPT\fiction-studio-ui-phase1`  
**Stack:** Next.js `16.5.3` (Turbopack), React, TypeScript, Tailwind CSS, Supabase (Auth, PostgreSQL, Storage)  
**Scope:** Read-only security audit. No UI, source code, `.env.local`, database rows, or uploaded media were modified or deleted during this audit.

---

## Executive Summary

**Overall Status:** **CONDITIONAL PASS (Ready for production after resolving 1 High and 2 Medium items)**

- Supabase Auth, PostgreSQL RLS, `public.admin_users` allowlist, and `fiction-media` Storage bucket policies are properly locked down against anonymous access.
- **Zero real `service_role` or `sb_secret_` credentials** exist in source code or `.next/static` build output.
- Public website design and functionality remain untouched.
- TypeScript check (`tsc --noEmit`) passed with exit code `0`, and `next build` passed cleanly (`0` errors).

---

## Live Probe Evidence (Executed Read-Only)

| Check | HTTP Status | Observed Result | Verdict |
|---|---:|---|---|
| `public.site_content` anonymous `SELECT` | `200` | Returns `id = 'primary'` (public website data). `hasAdminSettings: true`, `hasPinCode: true`, `hasInquiries: false`. | PASS (public read) / **FLAG** (`adminSettings.pinCode` exposed — see F-02) |
| `public.site_content` anonymous `PATCH` | `401` | `42501` permission denied | **PASS** |
| `public.site_content` anonymous `DELETE` | `401` | `42501` permission denied | **PASS** |
| `public.admin_users` anonymous `SELECT` | `401` | Blocked | **PASS** |
| `public.inquiries` anonymous `SELECT` | `401` | Blocked | **PASS** |
| `public.inquiries` anonymous `DELETE` | `401` | Blocked | **PASS** |
| `public.inquiries` anonymous `INSERT` | `201` | Allowed for Quote Modal & Contact Form (earlier E2E probe) | **PASS** |
| `public.media_assets` anonymous `SELECT` | `401` | `42501` permission denied | **PASS** |
| `public.media_assets` anonymous `INSERT` | `401` | Blocked | **PASS** |
| `storage` anonymous `list('')` (root) | `200` | `count: 0` (empty list) | **PASS** |
| `storage` anonymous `list('images')` | `200` | `count: 0` (empty list) | **PASS** |
| `storage` anonymous `image/png` upload | `400` | `403 AccessDenied: new row violates row-level security policy` | **PASS** |
| `storage` anonymous `DELETE` (nonexistent key) | `400` | `404 NoSuchKey` (existing media untouched; policy verified in SQL as admin-only) | PASS (by policy) / Untested against live object |
| `rpc/is_admin` anonymous `POST` | `200` | `false` | **PASS** |
| TypeScript `tsc --noEmit` | — | Exit code `0` | **PASS** |
| Production `next build` | — | Exit code `0` (`12` routes compiled, `- Environments: .env.local`) | **PASS** |

---

## Detailed Findings

### F-01 — Missing `.gitignore` File (Secrets Risk on Git Push)
- **Severity:** **HIGH**
- **Affected File:** Project root (`d:\ANTIGRAVITY\FICTION STUDIO WEBSITE\GIVEN BY CHATGPT\fiction-studio-ui-phase1\.gitignore` — does not exist)
- **Exact Problem:** Neither `.git` nor `.gitignore` exists in the project root. When initializing Git or pushing to GitHub for Vercel deployment, `.env.local` (containing Supabase project credentials), `node_modules/`, and `.next/` could accidentally be committed to a repository.
- **Recommended Fix:** Create a standard Next.js `.gitignore` file covering `.env`, `.env.*`, `!.env.example`, `node_modules/`, `.next/`, `out/`, and `*.tsbuildinfo` **before** running `git init` or pushing to GitHub.

---

### F-02 — Legacy `adminSettings.pinCode` Exposed in Public `site_content`
- **Severity:** **MEDIUM**
- **Affected Files / DB:**
  - `app/data/defaultSiteContent.ts` (lines `213`, `1304` — defines `pinCode: "1234"`)
  - `public.site_content` row `id = 'primary'` (live probe confirmed `hasAdminSettings: true`, `hasPinCode: true`, `hasPinEnabled: true`)
  - `.next/static` build output (contains `pinCode` property string)
- **Exact Problem:** The pre-Supabase local PIN lock object (`adminSettings.pinCode`) is no longer used by `AdminAuthGate.tsx` (Supabase Auth protects `/admin`), yet it is still stored in the publicly readable `site_content` JSONB column and bundled in client defaults.
- **Recommended Fix (Non-Destructive, Safe):**
  1. Strip `adminSettings` when saving `site_content` inside `SiteContentContext.tsx` (same way `inquiries` is already stripped).
  2. Optionally remove `adminSettings.pinCode` from `defaultSiteContent.ts` (keeping `totalViewsLabel` on its own field or leaving `adminSettings` as `{ totalViewsLabel }`).
  3. After approval, run a targeted non-destructive SQL `UPDATE` using `jsonb_set` / `#- '{adminSettings,pinCode}'` on `public.site_content` to remove only the unused `pinCode` key without touching any other content.

---

### F-03 — `image/svg+xml` Allowed in Public Storage Bucket
- **Severity:** **MEDIUM**
- **Affected DB Policy / Bucket Config:** `supabase/migrations/001_fiction_studio_admin.sql` (`fiction-media` bucket `allowed_mime_types`)
- **Exact Problem:** Allowing `image/svg+xml` in a public Storage bucket creates a stored XSS risk if an untrusted SVG containing `<script>` is ever uploaded and opened directly in a browser from the bucket URL.
- **Recommended Fix:** Remove `'image/svg+xml'` from `allowed_mime_types` on the `fiction-media` bucket (keep JPEG, PNG, WebP, GIF, MP4, WebM, QuickTime). Add client-side file size (50 MB) and MIME-type checks in `MediaLibraryPanel.tsx` for clearer error feedback before upload.

---

### F-04 — Missing HTTP Security Headers in `next.config.ts`
- **Severity:** **LOW**
- **Affected File:** `next.config.ts`
- **Exact Problem:** `next.config.ts` only configures `{ images: { unoptimized: true } }` and does not set baseline HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`).
- **Recommended Fix:** Add an async `headers()` block to `next.config.ts` returning `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a restrictive `Permissions-Policy`. *(Use `SAMEORIGIN` if you ever embed pages in same-origin iframes; YouTube embeds still work inside your page because `X-Frame-Options` controls who can frame **your** site.)*

---

### F-05 — Unauthenticated Public API Route `/api/youtube`
- **Severity:** **LOW**
- **Affected File:** `app/api/youtube/route.ts`
- **Exact Problem:** The YouTube metadata proxy is safely protected against SSRF (strictly extracts an 11-character video ID and constructs `https://www.youtube.com/oembed?url=...` itself), **but** it does not verify an authenticated admin session or apply rate limiting. Any visitor could trigger outbound fetches to YouTube oEmbed through your server.
- **Recommended Fix:** Require a valid Supabase admin session inside `/api/youtube/route.ts` (using `getSupabaseServerClient()` + `supabase.rpc('is_admin')`) or add lightweight rate limiting if public access is needed. *(Admin Panel YouTube auto-fetch will continue working seamlessly.)*

---

### F-06 — `NEXT_PUBLIC_SUPABASE_URL` Contains Extra Path Suffix in `.env.local`
- **Severity:** **LOW (Production Hygiene)**
- **Affected File:** `.env.local` (NOT modified during audit; no values printed)
- **Exact Problem:** `NEXT_PUBLIC_SUPABASE_URL` ends with a 9-character path suffix (e.g. `/rest/v1/`). The app safely strips this via `new URL(rawUrl).origin` in `lib/supabase/env.ts`, so runtime works cleanly — however, external tools or future scripts reading `NEXT_PUBLIC_SUPABASE_URL` directly expect just the bare origin.
- **Recommended Fix:** When entering environment variables in **Vercel Project Settings**, set `NEXT_PUBLIC_SUPABASE_URL` to the clean origin only: `https://<project-ref>.supabase.co`.

---

### F-07 — `sb_secret_` Substring Check in `.next/static` (False Positive — Verified)
- **Severity:** **INFO (No Action Required)**
- **Affected Output:** `.next/static/chunks/0nhclroy1j1fu.js`
- **Exact Finding:** Build scan flagged `1` occurrence of `"sb_secret_"`. Manual inspection confirmed it is **inside `@supabase/supabase-js`'s own key-prefix helper**:
  `c9=a=>a.startsWith("sb_publishable_")||a.startsWith("sb_secret_")`
- **Verdict:** **False positive.** Zero secret keys or `service_role` tokens are present in source code or build output.

---

### F-08 — Missing Client-Side URL Scheme Validation on Admin-Editable Links
- **Severity:** **LOW (Defense-in-Depth)**
- **Affected Files:** `app/components/BuyStorePageClient.tsx`, `app/components/WebAppPageClient.tsx`, `app/components/SiteFooter.tsx`
- **Exact Problem:** Links editable in `/admin` (`url`, `demoUrl`, `downloadUrl`, `socials.*`) are passed directly into `<a href={...}>`. Because only authenticated admins can write `site_content`, risk is low; however, validating that URLs start with `https://`, `http://`, or `/` prevents accidental `javascript:` URLs.
- **Recommended Fix:** Add a tiny `safeHref(url)` helper allowing only `https:`, `http:`, `mailto:`, `tel:`, and relative `/` paths.

---

### F-09 — Client-Side Only Protection on `/admin` Shell Route
- **Severity:** **INFO (Architecture Note)**
- **Affected Files:** `app/admin/page.tsx`, `app/components/admin/AdminAuthGate.tsx`
- **Exact Problem:** `/admin` is statically rendered (`○ /admin`) and gates dashboard access in the browser via `AdminAuthGate.tsx`. **All sensitive data and write operations are already strictly enforced server-side by PostgreSQL & Storage RLS**, so unauthorized visitors cannot read `inquiries`, `admin_users`, or `media_assets`, nor modify `site_content` or upload/delete media.
- **Recommended Fix:** Acceptable for Next.js static export / Vercel hosting with Supabase RLS. Optionally, adding a Next.js SSR middleware check can redirect unauthenticated requests away from `/admin` before HTML loads (not required for data security).

---

### F-10 — Inquiry Table Public `INSERT` Has No Rate Limiting / CAPTCHA
- **Severity:** **LOW (Spam Risk)**
- **Affected DB / Forms:** `public.inquiries` (`POST`), `ContactPageClient.tsx`, `QuoteModal.tsx`
- **Exact Problem:** Public visitors can submit inquiries (required for Contact & Quote forms). Length constraints are enforced (`CHECK char_length(...)`), but there is no spam/bot throttling if a bot discovers the REST endpoint.
- **Recommended Fix:** Optional future enhancement: add a lightweight honeypot field or Turnstile/reCAPTCHA if spam ever occurs.

---

## Checks That Passed Cleanly (No Issues)
- ✅ Zero `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, or `new Function()` usage in `app/` and `lib/`.
- ✅ Zero hardcoded API keys, passwords, or `service_role` tokens in source or build output.
- ✅ `public.admin_users`, `public.inquiries`, and `public.media_assets` are completely blocked from anonymous `SELECT`.
- ✅ `public.site_content` is read-only for anonymous visitors (`PATCH` / `DELETE` blocked with `401`).
- ✅ `fiction-media` bucket blocks anonymous listing (`count: 0` at both root and `images/`) and blocks anonymous image upload (`403 AccessDenied`).
- ✅ Private `inquiries` are NOT present in public `site_content.data` (`hasInquiries: false`).
- ✅ `ContactPageClient` and `QuoteModal` await `public.inquiries` insert **before** opening WhatsApp, and show errors on failure.
- ✅ `AdminDashboardClient` verifies `role === "admin"` against `public.admin_users` (with `public.is_admin()` RPC fallback) and provides clean `Sign Out`.

---

## Items Pending Human Verification
1. Confirm **both test inquiries** (`E2E Verification Test` & `Browser E2E Check`) appear in your signed-in **`/admin` → `Inquiries`** tab after refreshing, and confirm `Mark Read` / `Delete` work cleanly.
2. Confirm a direct public image URL from **Media Library → Cloud All → `Copy`** opens in an incognito browser tab (`200 OK`).
3. Confirm authenticated admin **upload → preview → copy URL → delete** works cleanly on a small dummy test file inside **Media Library**.

---

*Awaiting your approval before applying any of the recommended fixes (F-01 through F-08).*
