# FICTION STUDIO — Quick Add Project: YouTube + Instagram Update Report

**Date:** 2026-12-28  
**Project Root:** `d:\ANTIGRAVITY\FICTION STUDIO WEBSITE\GIVEN BY CHATGPT\fiction-studio-ui-phase1`  
**Stack:** Next.js `16.5.3` (Turbopack), React, TypeScript, Tailwind CSS  
**Scope:** Upgraded Admin Panel → Portfolio → Quick Add Project to detect and fetch metadata from both **YouTube** and **Instagram** links with zero database schema changes, zero modifications to existing portfolio records or media, zero changes to `.env.local` / security policies, zero public Portfolio design changes, and no deployment.

---

## Created & Modified Files

### Created
- [lib/videoUrl.ts](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/lib/videoUrl.ts) — Strict domain/scheme validator and platform detector (`parseVideoUrl()`) + duration formatter (`formatDurationSeconds()`).
- [app/api/video-metadata/route.ts](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/api/video-metadata/route.ts) — Rate-limited (`20` req / `60s` per IP, `429` + `Retry-After`) unified metadata API supporting YouTube (oEmbed + best-effort public duration) and Instagram (official Meta Graph oEmbed when `INSTAGRAM_OEMBED_ACCESS_TOKEN` is configured server-side, or public Open Graph metadata only — no login/CAPTCHA bypasses, never fabricates metadata).
- [VIDEO_QUICK_ADD_UPDATE_REPORT.md](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/VIDEO_QUICK_ADD_UPDATE_REPORT.md) — This report.

### Modified
- [app/api/youtube/route.ts](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/api/youtube/route.ts) — Reuses `parseVideoUrl()` and adds best-effort public `lengthSeconds` → `duration` extraction while keeping existing `/api/youtube` JSON contract and rate limiting 100% backwards-compatible.
- [app/components/AdminDashboardClient.tsx](file:///d:/ANTIGRAVITY/FICTION%20STUDIO%20WEBSITE/GIVEN%20BY%20CHATGPT/fiction-studio-ui-phase1/app/components/AdminDashboardClient.tsx) — Renamed heading to **`"Quick Add Project from Video Link"`**, updated subtitle to **`"Paste a YouTube video or Instagram Reel URL — automatically fetch available project details."`**, added live platform detection badge (`YouTube` / `YouTube Shorts` / `Instagram Reel` / `Instagram Post` / `Unsupported link`), loading/success/error states, one-click **`"Add Manually with This Link"`** fallback when Instagram restricts metadata, and upgraded per-card **Auto-Fetch** to support both YouTube and Instagram URLs.

---

## Supported URL Types

| Platform | Supported Patterns | Canonical Output |
|---|---|---|
| **YouTube Standard** | `youtube.com/watch?v=<11-char>`, `www.youtube.com/watch?v=<11-char>`, `m.youtube.com/watch?v=<11-char>` | `https://www.youtube.com/watch?v=<id>` |
| **YouTube Short Link** | `youtu.be/<11-char>`, `www.youtu.be/<11-char>` | `https://www.youtube.com/watch?v=<id>` |
| **YouTube Shorts** | `youtube.com/shorts/<11-char>`, `www.youtube.com/shorts/<11-char>` | `https://www.youtube.com/watch?v=<id>` |
| **YouTube Embed / Live** | `youtube.com/embed/<11-char>`, `youtube.com/live/<11-char>` | `https://www.youtube.com/watch?v=<id>` |
| **Instagram Reel** | `instagram.com/reel/<code>/`, `www.instagram.com/reel/<code>/`, `instagram.com/<user>/reel/<code>/` | `https://www.instagram.com/reel/<code>/` |
| **Instagram Post** | `instagram.com/p/<code>/`, `www.instagram.com/p/<code>/`, `instagram.com/<user>/p/<code>/` | `https://www.instagram.com/p/<code>/` |

**Rejected:** Non-HTTP(S) schemes (`javascript:`, `data:`), arbitrary domains (`example.com`, `evil-youtube.com`, `instagram.com.evil.com`), non-post Instagram paths (`/explore/`), malformed URLs, and inputs > 500 characters.

---

## Data & Thumbnail Handling
- **Zero DB schema changes:** Stores source video URL inside existing `PortfolioWorkItem.youtubeUrl` field and records the platform label (`"YouTube"`, `"YouTube Shorts"`, `"Instagram Reel"`, `"Instagram Post"`) in `tools`.
- **Editable fields before save:** Title, subtitle (channel/username when available), category (defaults to active Admin Portfolio tab), duration (real fetched duration when available), description, source URL, and thumbnail image URL.
- **No duplicate uploads:** Preserves valid fetched external `https:` thumbnail URLs directly and lets admins replace them anytime using the existing **Choose Media** picker (Supabase Media Library / Built-in Assets).
- **Honest Instagram fallback:** When Instagram blocks metadata access (login gate, private account, restricted preview, or unavailable post), the API returns HTTP `422` (`metadataAvailable: false`), displays a clear message, **never fabricates data**, and offers **`"Add Manually with This Link"`** so the admin can fill in title/thumbnail manually without losing the URL.

---

## Test Results

### 1. Static Checks & Unit Tests
| Check | Result | Details |
|---|---|---|
| TypeScript (`npx.cmd tsc --noEmit`) | **PASS** | Exit code `0` |
| `parseVideoUrl()` unit tests | **PASS** | `16/16` passed (YouTube watch/Shorts/`youtu.be`/embed, Instagram Reel/Post/user-prefixed, spoofed domains, `javascript:`, `/explore/`, invalid text) |
| `formatDurationSeconds()` unit tests | **PASS** | `5/5` passed (`4:32`, `0:45`, `1:02:05`, `0`→`null`, `-10`→`null`) |
| ESLint on new/API files | **PASS** | `lib/videoUrl.ts`, `app/api/youtube/route.ts`, `app/api/video-metadata/route.ts`: **`0` errors, `0` warnings** |
| ESLint on `AdminDashboardClient.tsx` | **EXIT `1`** | `3` pre-existing `react-hooks/set-state-in-effect` errors (`lines 207, 216, 222`), `1` new `react-hooks/purity` error (`Date.now()` at `line 322` inside `handleAddManualWithVideoLink`), `4` pre-existing warnings (`no-img-element`, `exhaustive-deps`). |
| Production build (`npm.cmd run build`) | **PASS** | Exit code `0`, **`13/13` routes** compiled cleanly (includes `ƒ /api/video-metadata` and `ƒ /api/youtube`) |

### 2. Live API Verification (`http://localhost:3005`)
| Test Case | HTTP | Result | Evidence |
|---|---:|---|---|
| YouTube standard watch (`dQw4w9WgXcQ`) | `200` | **PASS** | `ok: true`, `platformLabel: "YouTube"`, title, author, thumbnail fetched |
| YouTube Shorts (`aqz-KE-bpKQ`) | `200` | **PASS** | `ok: true`, `platformLabel: "YouTube Shorts"`, title & metadata fetched |
| YouTube short URL (`youtu.be/dQw4w9WgXcQ`) | `200` | **PASS** | `ok: true`, canonicalized to `watch?v=dQw4w9WgXcQ` |
| YouTube embed URL (`embed/dQw4w9WgXcQ`) | `200` | **PASS** | `ok: true`, canonicalized cleanly |
| Legacy `/api/youtube` compatibility | `200` | **PASS** | Existing fields intact + real fetched **`"duration": "3:33"`** |
| Public Instagram Reel (`C8u8tP2yO7x`) | `422` | **PASS (Honest Block)** | Instagram did not expose public OG metadata without auth/token; returned `metadataAvailable: false` with clear manual-entry message & preserved `canonicalUrl` (zero fabricated data) |
| Public Instagram Post (`C8u8tP2yO7x`) | `422` | **PASS (Honest Block)** | Same honest fallback with `platformLabel: "Instagram Post"` |
| Unavailable/nonexistent Instagram Reel | `422` | **PASS** | Returned `metadataAvailable: false` with clear manual-entry message |
| Invalid domain (`https://example.com/not-a-video`) | `400` | **PASS** | Rejected before any outbound request |
| Unsafe scheme (`javascript:alert(1)`) | `400` | **PASS** | Rejected before any outbound request |

### 3. Live UI Verification (`/admin` → `Portfolio`, Desktop `1440×900` & Mobile `390×844`)
- **Heading:** `"Quick Add Project from Video Link"` — **PASS**
- **Subtitle:** `"Paste a YouTube video or Instagram Reel URL — automatically fetch available project details into VFX."` — **PASS**
- **Live detection badge (read-only typing):**
  - `https://www.youtube.com/shorts/aqz-KE-bpKQ` → **`YouTube Shorts detected`** — **PASS**
  - `https://www.instagram.com/reel/C12345abcde/` → **`Instagram Reel detected`** — **PASS**
  - `https://example.com/test` → **`Unsupported link`** — **PASS**
- **Layout & health:** Zero horizontal overflow or clipping on Desktop (`1440×900`) and Mobile (`390×844`), `0` console errors, `0` failed network requests (`30/30` OK).

---

## Optional Future Enhancement (Not Required Now)
- **Guaranteed Instagram oEmbed fetching:** Instagram restricts unauthenticated page metadata for many Reels/Posts. `/api/video-metadata` **already supports** `process.env.INSTAGRAM_OEMBED_ACCESS_TOKEN` on the server (never exposed to the browser) — if you later create a Meta Developer App with `oEmbed Read` approval and set that environment variable on your server/Vercel, Instagram Reel/Post titles, usernames, and thumbnails will auto-fetch via the official Meta Graph API.
- **No deployment performed.** **No further development phase started.**
