# Luigii_D1 Multi-World Design Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Overhaul the website from placeholder "THE ATLAS" branding into **Luigii_D1**'s clean, album-centered multi-world experience featuring **Project '25 (2026, Monochrome)**, **D1 (2024, Cobalt Blue)**, and a future teaser for **Recipe for Nostalgia**.

**Architecture:** Use a data-driven `ReleaseTheme` engine attached to each `Release` in `src/lib/constants.ts`. Neutral dark hub pages (`/`, `/redeem`, `/booking`, `/admin`) keep messaging clean and focused, while `/releases/[slug]` and shared components (`Navbar`, `AudioPlayer`, `Footer`) dynamically apply the active world's palette, ambient wash, cover image, and typography. Multi-release physical units and entitlements bind accurately via `releaseId`.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React, Node.js test harness (`test-suite.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-02-luigii-d1-multiworld-design.md`

---

### Task 1: Stage Official Cover Art Assets
**Files:**
- Create: `public/images/project25-cover.jpg` (from uploaded monochrome Project '25 cover)
- Create: `public/images/d1-cover.jpg` (from uploaded cobalt D1 cover)

- [ ] Copy both user-uploaded cover images into `public/images/` and verify non-zero file sizes.

---

### Task 2: Domain Types, Data & Multi-Release Store
**Files:**
- Modify: `src/lib/types.ts`
- Modify: `src/lib/constants.ts`
- Modify: `src/lib/store.ts`
- Modify: `src/app/api/redeem/route.ts`

- [ ] Add `ReleaseTheme` and `TeaserRelease` interfaces to `src/lib/types.ts` and attach `theme: ReleaseTheme` to `Release`.
- [ ] Replace placeholder data in `src/lib/constants.ts` with `ARTIST_DATA` (Luigii_D1), `RELEASES` (`PROJECT_25_RELEASE`, `D1_RELEASE`), `UPCOMING_RELEASES` (`RECIPE_FOR_NOSTALGIA_TEASER`), and `FEATURED_RELEASE` pointing to `PROJECT_25_RELEASE`.
- [ ] Update `src/lib/store.ts` and `/api/redeem/route.ts` so `db.releases` holds all releases, `editions` aggregates all release editions, pre-seeded demo units cover both `Project '25` (`p25-card-0427`, `p25-relic-0001`, `p25-card-0099`) and `D1` (`d1-card-0108`), and `RedeemResult` + `/api/redeem` JSON response include `releaseId`.

---

### Task 3: Root Typography, Global Tokens & Theme-Aware Brand Shell
**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/components/AtlasLogo.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/Footer.tsx`

- [ ] Update `layout.tsx` fonts (`Inter`, `Space_Grotesk`, `Playfair_Display`, `JetBrains_Mono`) and Luigii_D1 metadata.
- [ ] Update `globals.css` base neutral obsidian palette (`#08080a` ground, neutral scrollbars) and CSS variable defaults.
- [ ] Update `AtlasLogo.tsx` to render the clean minimalist **LUIGII_D1** emblem & wordmark (accepting optional `accentColor` and `textColor`).
- [ ] Refactor `Navbar.tsx` & `Footer.tsx` to support optional `theme?: ReleaseTheme` so release worlds carry a unified atmosphere from header to footer, update links cleanly (`Worlds`, `Project '25`, `D1`, `Redeem`, `Booking`), and brand copyright to `LUIGII_D1`.

---

### Task 4: Clean Album-Centered Homepage & Future Horizon
**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/components/FeaturedReleaseSection.tsx`
- Modify: `src/components/PhysicalProductsSection.tsx`
- Modify: `src/components/ArtistSection.tsx`

- [ ] Redesign `HeroSection.tsx`: crisp artist introduction for `Luigii_D1`, immediate clarity ("Two sonic worlds. Tangible physical collectibles."), and direct gateway CTAs into `Project '25` (latest) and `/redeem`.
- [ ] Redesign `FeaturedReleaseSection.tsx` as the **Album Worlds** section presenting:
  1. **World 01 — Project '25 (2026 · Monochrome)** with `/images/project25-cover.jpg` and monochrome styling.
  2. **World 02 — D1 (2024 · Cobalt Blue)** with `/images/d1-cover.jpg` and saturated cobalt styling.
  3. **Coming Next — Recipe for Nostalgia** minimal horizon teaser strip.
- [ ] Update `PhysicalProductsSection.tsx` & `ArtistSection.tsx` to use neutral obsidian styling, clean Luigii_D1 copy, real edition counts/limits, and cover art thumbnails rather than `ui-reference.jpg` crops.
- [ ] Update `src/app/page.tsx` metadata and layout.

---

### Task 5: Dynamic Multi-World Album Experience & Audio Player
**Files:**
- Modify: `src/app/releases/[slug]/page.tsx`
- Modify: `src/components/AudioPlayer.tsx`

- [ ] Refactor `src/app/releases/[slug]/page.tsx` to resolve `slug` against `RELEASES` (supporting both `project-25` and `d1`, `notFound()` otherwise), apply `release.theme` tokens across backgrounds, typography (`geometric` vs `editorial`), glows, borders, buttons, tabs, tracklist rows, personal note, gallery cards (showing real cover artwork), and share URLs.
- [ ] Check per-release entitlement in `localStorage` (`releaseId` or `releaseSlug`) + show inline feedback instead of blocking `alert()` where possible.
- [ ] Refactor `AudioPlayer.tsx` to take `release: Release` (for cover art, `artistName`, and `theme` styling), removing hardcoded gold `#c8a97e` and `ui-reference.jpg` references.

---

### Task 6: Update Redemption, Booking & Admin Portal for Multi-Release Luigii_D1
**Files:**
- Modify: `src/components/RedemptionForm.tsx`
- Modify: `src/app/redeem/page.tsx`
- Modify: `src/app/redeem/[publicId]/page.tsx`
- Modify: `src/app/booking/page.tsx`
- Modify: `src/app/admin/page.tsx`

- [ ] Update `RedemptionForm.tsx` to bind `data.releaseId` dynamically into `localStorage` (not hardcoded), align presets with `p25-card-0427`, `p25-relic-0001`, `d1-card-0108`, `p25-card-0099`, and style cleanly in neutral obsidian hub tones.
- [ ] Update `/redeem`, `/redeem/[publicId]`, and `/booking` metadata, copy (`Luigii_D1`), and neutral obsidian styling.
- [ ] Update `/admin/page.tsx` to support selecting both release (`Project '25` / `D1`) and edition in batch manufacturing, print **LUIGII_D1** on QR sheets, and match neutral obsidian hub palette.

---

### Task 7: Verification, Test Suite, Build, Commit & Push
**Files:**
- Modify: `test-suite.mjs`

- [ ] Update `test-suite.mjs` to test homepage world doors (`Project '25`, `D1`, `Recipe for Nostalgia`), both `/releases/project-25` and `/releases/d1`, `/redeem`, `/redeem/p25-card-0427`, `/booking`, `/admin`, `/api/redeem` (valid, duplicate, wrong code for both releases), `/api/booking`, `/api/admin/auth`, and `/api/admin/batch` across releases.
- [ ] Run TypeScript check (`tsc --noEmit`) + `next build` (`BypassSandbox: true`).
- [ ] Start production server (`BypassSandbox: true`), execute `test-suite.mjs` + HTTP inspection checks, verify 100% pass, stop server, commit changes, and push to `origin/main`.
