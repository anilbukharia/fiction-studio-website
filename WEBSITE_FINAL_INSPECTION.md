# FICTION STUDIO — Complete Website Final Inspection Report

**Inspection Date:** 2026-12-28  
**Project Root:** `d:\ANTIGRAVITY\FICTION STUDIO WEBSITE\GIVEN BY CHATGPT\fiction-studio-ui-phase1`  
**Live Local URL Inspected:** `http://localhost:3005` (Next.js `16.5.3` production build)  
**Scope:** Strictly **read-only** inspection across all 9 routes (Desktop `1440×900` & Mobile `390×844`), live Supabase `public.site_content`, `public/` assets, Admin Panel source code, TypeScript, and ESLint.  
**Modifications Made:** **None** (no code, database, storage, UI, or content changed; nothing deployed).

---

## Executive Summary

| Severity | Count | Key Themes |
|---|---:|---|
| **CRITICAL** | **0** | No data loss, crashes, broken builds, console errors, or exposed secrets found. |
| **HIGH** | **3** | Homepage `Selected Projects` & `Creative Services` bypass Supabase CMS; live DB `portfolioWorks[0]` (`"The Last Warrior"`) points to the wrong portrait image; ESLint fails with 7 `react-hooks/set-state-in-effect` errors. |
| **MEDIUM** | **7** | Silent Supabase error swallowing in Media Library delete/replace/upload rollback & Inquiry mark-read/delete/migration; broken Inquiry `Reply` WhatsApp link builder; local-only `Reset to Default`; `public/` 14.44 MB unoptimized assets & MD5 duplicates; 24 raw `<img>` tags (`next/image` unused); missing `favicon`, `not-found.tsx`, `error.tsx`, `robots.ts`, `sitemap.ts`; Admin login exposes founder email/backend name. |
| **LOW** | **9** | Stub footer `Privacy`/`Terms`/`Sitemap` links, `"Showcase the tools..."` template copy, Animation card ignores Admin image override, `"Editorial Portrait Grade"` still play icon, title truncation on `/portfolio`, `Buy` copy spacing, Contact social grid orphan card, Quote Modal dropdown casing & `<label htmlFor>` links, filename with spaces (`hero-portrait front facing.png`). |
| **PASS** | **12** | Zero console errors, zero failed network requests, zero horizontal overflow across all 9 routes (desktop & mobile), clean mobile menu drawer, `/source-code` → `/buy` redirect, all live external URLs `200 OK`, zero `<img>` missing `alt`, zero `TODO`/`FIXME`/`lorem`/empty `href="#"`/`console.log`/`dangerouslySetInnerHTML`, `tsc --noEmit` exit `0`, zero legacy `pinCode`/`pinEnabled` references, anonymous DB/Storage isolation intact. |

> **Honest Scope Note (Read-Only Limitations):** Admin Panel UI mutations (save, upload, replace, delete, sign-in) and live Contact/Quote form submissions were **not executed** because this inspection is strictly read-only and the isolated QA browser does not hold your Supabase admin password. Those workflows were audited through complete **source-code inspection** and clearly marked below.

---

## Check-by-Check Summary (Requested Areas 1–9)

| # | Area | Verdict | Summary |
|---|---|---|---|
| **1** | UI consistency & responsive design (desktop & mobile) | **PASS** (minor LOW polish) | All 9 routes render cleanly at `1440×900` and `390×844` with **0 horizontal overflow**, clean header (`~78.8px` desktop, `~72.8px` mobile), and working mobile drawer. Minor polish: `/contact` orphan social card, `/portfolio` title truncation. |
| **2** | Missing content, placeholder text, broken images & videos | **HIGH** | Zero `404` images and zero `<video>` tags on public pages. However, live DB `portfolioWorks[0]` (`"The Last Warrior"`) uses the uploaded front-facing portrait instead of `/images/vfx-warrior.jpg`; `SoftwareUsedSection.tsx` has template copy; `Privacy`/`Terms`/`Sitemap` are stub links; `Buy Store` has `downloadUrl: NONE` until post-payment manual delivery (expected per design). |
| **3** | All buttons, navigation links & forms | **MEDIUM** | All nav links, filter pills, Quote Modal (`9` service options), Project Modal, and `/source-code` → `/buy` redirect work cleanly. **Defects:** Inquiry `Reply` WhatsApp link breaks on emails/`+91` numbers; footer `Privacy`/`Terms`/`Sitemap` point to `/` or `/services`. |
| **4** | Admin Panel functionality & Supabase sync | **HIGH** | Auth gate, 11 sidebar tabs, cloud sync, YouTube API auto-fetch, and JSON backup exist and compile cleanly. **Defects:** Homepage `ProjectsSection` & `ServicesSection` ignore Supabase; `resetToDefault` only clears localStorage; `markInquiryReadInCloud` / `deleteInquiryInCloud` / `migrateLocalToCloud` ignore/swallow `{ error }`. |
| **5** | Media Library upload, replace, preview & delete | **MEDIUM** *(code audit)* | Upload allowlist, SVG block, 50 MB limit, drag-and-drop, picker modal, copy URL, and preview are cleanly implemented. **Defects:** `handleDelete` ignores `{ error }`; `handleReplaceFile` ignores DB update `{ error }` & keeps old extension path; `handleUploadFiles` leaves orphaned Storage file if DB insert fails. Live write tests skipped (read-only). |
| **6** | Portfolio, services, pricing & homepage management | **HIGH** | `/services`, `/portfolio`, `/web-app`, `/buy`, and `/vision` read live Supabase data properly. **Defect:** Homepage `/` `ProjectsSection.tsx` and `ServicesSection.tsx` read static `studioData.ts`; `AppStoreSection.tsx` hardcodes 2 IDs; `/services` Animation card bypasses `service.image`. |
| **7** | Browser console errors & runtime issues | **PASS** | `0` console errors and `0` failed network requests across all 9 routes in the headless QA browser. |
| **8** | Performance & image loading | **MEDIUM** | `public/images/` totals **14.44 MB** across 17 large JPEGs/PNGs (`485 KB`–`2,101 KB` each), including **3 byte-for-byte MD5 duplicate pairs** and unused `hero-portrait.jpg` (`2.1 MB`). All 24 images use raw `<img>` with `images: { unoptimized: true }`. |
| **9** | TypeScript, ESLint & build issues | **HIGH** | `tsc --noEmit`: **PASS (`0` errors)**. Previous production build on identical code: **PASS (`12` routes)**. ESLint (`npm.cmd run lint`): **EXIT `1`** (`7` pre-existing `react-hooks/set-state-in-effect` errors, `28` warnings). |

---

## Detailed Findings

### HIGH Issues

#### H-01 — Homepage `Selected Projects` & `Creative Services` Do Not Sync With Admin Panel / Supabase
- **Severity:** **HIGH**
- **Affected Files:**
  - [ProjectsSection.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/ProjectsSection.tsx#L6-L11) (imports static `PROJECTS` from `studioData.ts`)
  - [ServicesSection.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/ServicesSection.tsx#L14) (imports static `SERVICES` from `studioData.ts`)
  - [AppStoreSection.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/AppStoreSection.tsx#L38-L41) (hardcodes `i.id === "fiction-stock-ai" || i.id === "fiction-travel"`)
- **Problem:** Changes made in `/admin` → **Portfolio** (including YouTube auto-fetched projects) and `/admin` → **Services & Pricing** appear on `/portfolio` and `/services`, **but never update on the Homepage (`/`)**. This is why `/` shows `/images/vfx-warrior.jpg` for `"The Last Warrior"` while `/portfolio` shows the edited Supabase image. Additionally, `AppStoreSection.tsx` duplicates `Fiction Stock AI` and `Fiction Travel` across both `Websites` and `Applications` sections on `/` and would break if those IDs are renamed.
- **Suggested Correction:** Connect `ProjectsSection.tsx` to `useSiteContent().content.portfolioWorks` (showing the featured/top 4 items or filtered list), connect `ServicesSection.tsx` to `useSiteContent().content.servicesCatalog` (top 6 cards with fallback icons/scrims), and drive `AppStoreSection.tsx` strictly by `kind === "Applications"` or an explicit `featuredOnHome` flag.

#### H-02 — Live Portfolio Item `"The Last Warrior"` Uses Awkwardly Cropped Portrait Image
- **Severity:** **HIGH** (Visible visual defect on `/portfolio`)
- **Affected Page / Live DB Record:** `/portfolio` — `public.site_content` (`id = 'primary'`), `data.portfolioWorks[0]` (`"The Last Warrior"`, category `VFX`)
- **Problem:** `portfolioWorks[0].image` currently points to `https://vikrsppgtruobftkldls.supabase.co/storage/v1/object/public/fiction-media/images/1798438335618-hero-portrait_front_facing.png` (1.97 MB white-background front-facing portrait of Anil, cropped across the eyes inside the `275×171.9px` card) instead of `/images/vfx-warrior.jpg`. *(Likely updated during an earlier Media Library test.)*
- **Suggested Correction:** In `/admin` → **Portfolio**, set `"The Last Warrior"` thumbnail back to `/images/vfx-warrior.jpg` (via Media Library → Built-in Assets → VFX Warrior) and click **Save Changes**.

#### H-03 — ESLint Fails With 7 Pre-Existing React Hook Errors
- **Severity:** **HIGH** (Code Quality / CI Blocker)
- **Affected Files (`npm.cmd run lint` → EXIT `1`, 35 problems: 7 errors, 28 warnings):**
  - `app/components/AdminDashboardClient.tsx` — lines `155`, `164`, `170` (`react-hooks/set-state-in-effect`)
  - `app/components/QuoteModal.tsx` — line `53` (`react-hooks/set-state-in-effect`)
  - `app/components/admin/AdminAuthGate.tsx` — line `107` (`react-hooks/set-state-in-effect`)
  - `app/components/admin/MediaLibraryPanel.tsx` — line `117` (`react-hooks/set-state-in-effect`)
  - `app/context/SiteContentContext.tsx` — line `254` (`react-hooks/set-state-in-effect`)
- **Problem:** While `next build` and `tsc --noEmit` succeed, `npm run lint` exits `1` due to synchronous `setState` calls inside `useEffect` (React 19 strict lint rule), which can cause cascading renders or fail CI pipelines that run ESLint.
- **Suggested Correction:** Refactor each flagged effect to derive initial state via lazy `useState`/keyed props (`QuoteModal`), guard async state updates inside async callbacks (`AdminAuthGate`, `MediaLibraryPanel`, `AdminDashboardClient`), and defer localStorage hydration safely in `SiteContentContext`. Also clean up the 2 unused variable warnings (`HeroSection.tsx:12`, `SiteContentContext.tsx:288`), `exhaustive-deps` warning (`AdminDashboardClient.tsx:159`), and `postcss.config.mjs:1`.

---

### MEDIUM Issues

#### M-01 — Media Library Error Handling & Upload Atomicity Gaps
- **Severity:** **MEDIUM** *(Code Audit — Live Write Path Untested)*
- **Affected File:** [MediaLibraryPanel.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/admin/MediaLibraryPanel.tsx#L146-L248)
- **Problem:**
  1. `handleDelete()` (lines `234–248`) does **not** check `{ error }` returned by `supabase.storage.remove(...)` or `supabase.from("media_assets").delete()...`. Because Supabase JS resolves errors inside `{ error }` instead of throwing, a failed delete could silently toast `"Media deleted."`.
  2. `handleReplaceFile()` (lines `207–225`) does **not** check `{ error }` from `media_assets.update(...)`, and reuses the old `storage_path` even if the replacement file has a different extension/MIME type (e.g., replacing `.png` with `.jpg` or `.mp4`).
  3. `handleUploadFiles()` (lines `146–170`) does not roll back/remove the uploaded Storage object if the subsequent `media_assets.insert(...)` fails, which can leave orphaned files in the bucket.
- **Suggested Correction:** Check `{ error }` on every Supabase Storage and table call, throw with a descriptive message on failure, remove orphaned uploads in a `catch` block if metadata insert fails, and restrict replace to the same media extension (or update `storage_path`).

#### M-02 — Supabase Error Swallowing & Local-Only `Reset to Default` in Context
- **Severity:** **MEDIUM**
- **Affected Files:**
  - [SiteContentContext.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/context/SiteContentContext.tsx#L383-L386) (`migrateLocalToCloud` swallows `inqErr`)
  - [SiteContentContext.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/context/SiteContentContext.tsx#L499-L517) (`markInquiryReadInCloud`, `deleteInquiryInCloud`, `resetToDefault`)
  - [AdminDashboardClient.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/AdminDashboardClient.tsx#L2096-L2101)
- **Problem:**
  1. `markInquiryReadInCloud` and `deleteInquiryInCloud` do not return or check `{ error }`, so the Admin UI removes/marks items optimistically even if the database operation fails.
  2. `migrateLocalToCloud` ignores `inqErr` and returns `{ ok: true, inquiriesMigrated: 0 }`.
  3. `resetToDefault()` clears `localStorage` and resets React state, **without saving to Supabase Cloud** — reloading the page silently restores the previous cloud data.
- **Suggested Correction:** Return `{ ok, error }` from all cloud mutation helpers and only update optimistic UI state when `ok === true`. In `AdminDashboardClient`, either label Reset clearly as `"Reset Draft to Defaults (Click Save to Publish)"` and set `hasUnsavedChanges(true)`, or await `saveContent(DEFAULT_SITE_CONTENT)`.

#### M-03 — Broken WhatsApp `Reply` Link in Admin Inquiries
- **Severity:** **MEDIUM**
- **Affected File:** [AdminDashboardClient.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/AdminDashboardClient.tsx#L1912)
- **Problem:**
  ```tsx
  href={`https://wa.me/91${inq.contact.replace(/\D/g, "") || draft.brand.whatsapp.replace(/\D/g, "")}`}
  ```
  - If a client submits an email like `rahul2024@gmail.com`, it builds `https://wa.me/912024`.
  - If a client submits an email with no digits (`priya@gmail.com`), it falls back to Anil's **own** WhatsApp number.
  - If a client enters `+91 7008136191`, it double-prefixes to `https://wa.me/91917008136191`.
- **Suggested Correction:** Parse `inq.contact`: if it contains `@`, render a `mailto:` Reply button; otherwise strip non-digits, strip leading `91` when length is `12`, and only build `https://wa.me/91${tenDigits}` when a valid 10-digit Indian phone number (or 11–15 digit international number) is present.

#### M-04 — Heavy Unoptimized `public/images/` Assets (14.44 MB) & Exact Duplicate Files
- **Severity:** **MEDIUM** (Performance)
- **Affected Directory:** `public/images/` (17 files, **14.44 MB** total; every file is `485 KB`–`2,101 KB`)
- **Exact Byte-for-Byte MD5 Duplicates Found:**
  - `service-video-edit.jpg` === `services-banner.jpg` (`596 KB` × 2, MD5 `218CDE4D...`)
  - `service-animation.jpg` === `service-motion.jpg` (`577 KB` × 2, MD5 `7F1895D0...`)
  - `vfx-warrior.jpg` === `service-vfx-split.jpg` (`697 KB` × 2, MD5 `B4D802A9...`)
- **Unused Large File:**
  - `hero-portrait.jpg` (`2,101 KB` — unused in code and live DB; `hero-portrait.png` is used instead).
- **Note:** `hero-portrait front facing.png` (`2,016 KB`) *is* used on `/vision` via URL-encoded `/images/hero-portrait%20front%20facing.png`.
- **Suggested Correction:** Remove the 3 duplicate copies and unused `hero-portrait.jpg` (saves **3.97 MB** immediately) and compress remaining photos to WebP (`~80–180 KB` each) to cut initial payload by ~80%+.

#### M-05 — All 24 Images Use Raw `<img>` With `images: { unoptimized: true }`
- **Severity:** **MEDIUM** (Performance / LCP / Bandwidth)
- **Affected Files:** `next.config.ts` and 10 UI components (`HeroSection`, `ServicesSection`, `ProjectsSection`, `ServicesPageClient`, `PortfolioPageClient`, `BuyStorePageClient`, `VisionPageClient`, `CtaBanner`, `AdminDashboardClient`, `MediaLibraryPanel`).
- **Problem:** Zero `<Image />` components from `next/image` are used, causing 28 ESLint `@next/next/no-img-element` warnings, no automatic responsive `srcset`, no WebP/AVIF negotiation, and eager loading of below-the-fold images.
- **Suggested Correction:** Add `loading="lazy"` to below-the-fold `<img>` elements immediately (zero visual change), or migrate key hero/card images to `next/image` when deploying on Vercel (removing `unoptimized: true` and adding `images.remotePatterns` for `*.supabase.co` and `i.ytimg.com`).

#### M-06 — Missing Standard Next.js Metadata, Favicon, Error & SEO Files
- **Severity:** **MEDIUM** (Production Polish & SEO)
- **Affected Directory:** `app/`
- **Problem:** The project has no `favicon.ico` / `app/icon.png` (causes default blank icon in browser tabs), no `app/not-found.tsx` (custom 404), no `app/error.tsx` (runtime error boundary), no `app/robots.ts`, and no `app/sitemap.ts`.
- **Suggested Correction:** Add a crisp purple `F.` `app/icon.png`, branded `app/not-found.tsx` & `app/error.tsx`, and lightweight `app/robots.ts` / `app/sitemap.ts` (disallow `/admin` in `robots.ts`).

#### M-07 — Admin Login Screen Exposes Founder Email Placeholder & Backend Provider
- **Severity:** **MEDIUM** (Minor Security/UX Hygiene)
- **Affected File:** [AdminAuthGate.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/admin/AdminAuthGate.tsx#L316-L335)
- **Problem:** The public `/admin` login form shows `placeholder="anilmeher8@gmail.com"` (exposing the exact admin account email) and subtitle `"Sign in with your Supabase admin email & password."` (exposing backend provider).
- **Suggested Correction:** Change placeholder to `"admin@example.com"` or `"Enter your admin email"`, and subtitle to `"Sign in with your authorized administrator credentials."`.

---

### LOW Issues

| ID | Page / Component | Issue | Suggested Correction |
|---|---|---|---|
| **L-01** | `SiteFooter.tsx` (lines `199–207`) | Bottom utility links `Privacy` and `Terms` both route to `/`, and `Sitemap` routes to `/services`. `"Whatsapp"` casing should be `"WhatsApp"`. | Add lightweight `/privacy` and `/terms` pages (or remove dead links), point `Sitemap` to `/sitemap.xml`, and capitalize `"WhatsApp"`. |
| **L-02** | `SoftwareUsedSection.tsx` (line `179`) | Subtitle reads `"Showcase the tools and technologies used in each project."` (reads like template/admin copy). | Update to visitor-facing copy, e.g. `"Industry-standard software and AI tools powering our studio pipeline."`. |
| **L-03** | `ServicesPageClient.tsx` (lines `155–170`) | The `Animation` service card (`id === "animation"`) renders a hardcoded 2D/3D vector split instead of `service.image`, so changing its photo in Admin Panel has no effect on `/services`. | Allow `service.image` to render if customized (or document/add a toggle). |
| **L-04** | `PortfolioPageClient.tsx` (`"Editorial Portrait Grade"`) | Project tagged `"Still"` displays a video Play-button overlay on its thumbnail. | Show an expand/eye icon instead of `Play` when `duration === "Still"` and there is no `youtubeUrl`. |
| **L-05** | `PortfolioPageClient.tsx` (card grid) | `"Modern Home – 1800 sq.ft."` truncates to `"Modern Home – 1800 ..."` on desktop 4-column cards. | Allow `line-clamp-2` or shorten the card title slightly. |
| **L-06** | `BuyStorePageClient.tsx` (hero & software sub-tabs) | Minor visual spacing in copy (`"Project Files , and"` and `"( 1 )"` rendered around count badges) and Buy Store `Project Files` / `Prompts` items currently have `demoUrl: NONE` & `downloadUrl: NONE` (expected until post-payment manual delivery, but verify links before going live). | Clean up JSX whitespace around comma/parentheses; populate demo/download links when products are ready. |
| **L-07** | `ContactPageClient.tsx` | On desktop, the 5 social profile links in a 2-column grid leave `Facebook` as a full-width orphan on row 3. | Use `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` or add a 6th `WhatsApp` card to balance the grid. |
| **L-08** | `QuoteModal.tsx` | Dropdown option casing is inconsistent (`VFX video`, `Ai video Editing`, `Home design`, `App development`, `Any online works`). Also `<label>` tags lack `htmlFor` matching input `id`s (same pattern in `ContactPageClient.tsx`). | Normalize capitalization (Title Case) and link `<label htmlFor="...">` to input `id`s for screen-reader accessibility. |
| **L-09** | `public/images/hero-portrait front facing.png` | Filename contains spaces, requiring `%20` URL encoding on `/vision` and in `MediaLibraryPanel.tsx`. Also note `Child Dose Calculator` is grouped under `Websites` rather than `Applications` on `/web-app`. | Rename file to `hero-portrait-front-facing.png` (and update references) and confirm intended category for `Child Dose Calculator`. |

---

### Checks That Passed Cleanly (PASS)

1. **PASS — Zero console errors & zero failed network requests** across all 9 routes on Desktop & Mobile.
2. **PASS — Zero horizontal overflow** on Desktop (`1440×900`) and Mobile (`390×844`) across `/`, `/services`, `/portfolio`, `/web-app`, `/buy`, `/vision`, `/contact`, `/admin` *(0.4px subpixel rounding only, zero scrollbar)*.
3. **PASS — Header & Mobile Drawer** render cleanly without wrapping or clipping; mobile drawer opens, navigates, and closes cleanly.
4. **PASS — All route HTTP statuses `200 OK` & `/source-code` → `/buy` redirect works cleanly.**
5. **PASS — All interactive filters & modals work** (`/` Selected Projects filters + Quote Modal 9 options, `/services` pricing category tabs, `/portfolio` 8 filters + detail modal, `/web-app` filters, `/buy` group tabs & software sub-tabs).
6. **PASS — All 10 live external URLs checked are reachable (`200 OK`)** (4 live Netlify/AI Studio apps, YouTube channel, Supabase public image URL; social links skipped from HEAD due to bot protection).
7. **PASS — Zero `<img>` tags missing `alt` attributes** across all 44 source files.
8. **PASS — Zero `TODO`/`FIXME`/`lorem ipsum`/empty `href="#"`/`console.log`/`localhost`/unsafe `dangerouslySetInnerHTML`** hits in `app/` and `lib/`.
9. **PASS — Zero legacy `pinCode` / `pinEnabled` references** in source code, build output, and live `public.site_content`.
10. **PASS — TypeScript check (`npx tsc --noEmit`) passed with exit code `0`.**
11. **PASS — Anonymous Supabase DB & Storage isolation intact** (`admin_users`, `inquiries`, `media_assets` `SELECT` → `401`; `storage.list('')`, `'images'`, `'videos'` → `0` items; `is_admin()` → `false`).
12. **PASS — HTTP Security Headers active** on `/` (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy`, `X-DNS-Prefetch-Control: on`).

---

## Route-by-Route Snapshot

| Route | HTTP | Title | Desktop Overflow | Mobile Overflow | Images | Console Errors | Key Notes |
|---|---|---|---|---|---|---|---|
| `/` | `200` | `FICTION STUDIO — Anil Bukharia \| Creative Studio & Digital Experiences` | None | None | 16 vis | 0 | `ProjectsSection` & `ServicesSection` hardcoded (H-01) |
| `/services` | `200` | `Services & Pricing — FICTION STUDIO \| Anil Bukharia` | None | None | 10 vis | 0 | Template subtitle (L-02); Animation ignores `service.image` (L-03) |
| `/portfolio` | `200` | `Portfolio — FICTION STUDIO \| Anil Bukharia` | None | None | 9 vis | 0 | `"The Last Warrior"` wrong portrait (H-02); title truncation (L-05); play icon on still (L-04) |
| `/web-app` | `200` | `Web & App — FICTION STUDIO \| Anil Bukharia` | None | None | 0 (UI cards) | 0 | Clean; confirm `Child Dose Calculator` category (L-09) |
| `/buy` | `200` | `Buy — FICTION STUDIO \| Websites, Apps, Project Files & Prompts` | None | None | 10 vis | 0 | Minor copy spacing (L-06); clean software sub-tabs |
| `/vision` | `200` | `Vision — FICTION STUDIO \| Anil Bukharia` | None | None | 2 vis | 0 | Clean; filename spaces (L-09) |
| `/contact` | `200` | `Contact — FICTION STUDIO \| Anil Bukharia` | None | None | 0 | 0 | Clean form; orphan social card (L-07) |
| `/admin` | `200` | `Admin Dashboard — FICTION STUDIO` | None | None (0.4px rounding) | 0 | 0 | Auth gate verified; email placeholder hygiene (M-07); dashboard mutations code-audited (H-01, M-01–M-03) |
| `/source-code` | `307`→`/buy` | Redirects to `/buy` | — | — | — | 0 | Clean redirect |

---

## Representative Screenshot Evidence (Read-Only QA Browser)
Saved under `C:\Users\anilm\.gemini\antigravity\brain\390284b5-fb21-4f19-a6b8-6e34025f5b8b\browser_sandbox\screenshots\`:
- `/` Desktop & Mobile + Drawer: `step_2_shot_1.png`, `step_6_shot_1.png`, `step_8_shot_1.png`, `step_8_shot_2.png`
- `/services`: `step_13_shot_1.png`, `step_17_shot_1.png`, `step_19_shot_1.png`
- `/portfolio`: `step_23_shot_1.png`, `step_25_shot_1.png`
- `/web-app`: `step_27_shot_1.png`
- `/buy`: `step_31_shot_1.png`, `step_34_shot_1.png`
- `/vision`: `step_39_shot_1.png`, `step_41_shot_2.png`
- `/contact`: `step_44_shot_1.png`, `step_46_shot_1.png`
- `/admin`: `step_48_shot_1.png`, `step_48_shot_2.png`

---

## Recommended Fix Priority (When Ready)
1. **Quick content fix (1 min in `/admin`):** Restore `"The Last Warrior"` thumbnail to `/images/vfx-warrior.jpg` (**H-02**).
2. **CMS sync fix:** Wire `ProjectsSection.tsx`, `ServicesSection.tsx`, and `AppStoreSection.tsx` to `useSiteContent()` (**H-01**).
3. **Reliability fixes:** Check `{ error }` in `MediaLibraryPanel.tsx` & `SiteContentContext.tsx` (**M-01**, **M-02**), fix Inquiry WhatsApp `Reply` link (**M-03**), clean `/admin` login placeholder (**M-07**).
4. **Performance & polish:** Deduplicate/compress `public/images/` (**M-04**), add `favicon` + `not-found.tsx` + `error.tsx` + `robots.ts` + `sitemap.ts` (**M-06**), fix the 7 ESLint hook errors (**H-03**), and polish **L-01**–**L-09**.
