# Luigii_D1 Website Design Overhaul — Multi-World Architecture

**Date:** 2026-12-02  
**Status:** Approved via `/brainstorming` (Approach A) & `/goal`  
**Artist:** Luigii_D1  

---

## 1. Intent & Why

The initial build established the technical foundation (physical copy cryptographic redemption, album portal, booking inquiries, and admin batch manufacturing) using placeholder "THE ATLAS" branding and generic gold-on-black styling.

This overhaul aligns the entire site with **Luigii_D1**'s real artistic identity and discography. Rather than a generic artist page, the website acts as a **clean, calm hub leading into self-contained album worlds** — each shaped directly by its cover art, palette, typography, and atmosphere — while keeping the direct-to-fan purpose (listen, collect physical editions, redeem activation codes) effortless to grasp at first glance.

## 2. Core Experience & Discography Structure

1. **Hub Pages (`/`, `/redeem`, `/redeem/[publicId]`, `/booking`, `/admin`)**
   - Neutral, uncluttered dark obsidian aesthetic (`#08080a` ground, `#f4f4f5` crisp foreground, muted slate secondary text, thin neutral borders).
   - No competing neon or gold palettes on the hub so each album world's color identity stands out cleanly.
   - **Homepage (`/`)** is intentionally centered around the two released album worlds:
     1. **World 01 — `Project '25` (2026 · Latest Release)**: Monochrome B&W visual doorway using `/images/project25-cover.jpg`. Leads as the primary featured project.
     2. **World 02 — `D1` (2024 · Debut Project)**: Deep electric cobalt blue visual doorway using `/images/d1-cover.jpg`. Sits cleanly alongside/after Project '25 as a distinct blue world.
     3. **Coming Next — `Recipe for Nostalgia` (TBA)**: Minimal, understated future world card signaling an expanding discography without visual noise.
     4. **Physical Collectibles & Activation**: Concise overview of Album Cards and THE RELIC USB-C editions with clear path to `/redeem`.
     5. **Artist & Booking**: Clean, brief artist statement for Luigii_D1 with full-bio modal and link to `/booking`.

2. **Dynamic Album Worlds (`/releases/[slug]`)**
   - **`/releases/project-25` (Monochrome World)**
     - Ground: `#050505` pure obsidian black; elevated surfaces `#0d0d0d` and `#141414`.
     - Accent: crisp pure white `#ffffff` and silver mist `#d4d4d8`; borders `#262626`.
     - Typography tone: thin/clean wide-tracked geometric sans-serif (`Space Grotesk` / `Inter`) echoing the cover art's `PROJECT '25` wordmark, crisp uppercase metadata, subtle diagonal light-beam ambient wash.
   - **`/releases/d1` (Electric Cobalt World)**
     - Ground: `#030817` deep nocturnal navy-black; elevated surfaces `#07112b` and `#0b1a40`.
     - Accent: saturated electric cobalt `#2563eb` / `#3b82f6` and ice blue `#93c5fd`; borders `#172554`.
     - Typography tone: intimate editorial serif (`Playfair Display`) paired with cool ice-blue highlights and deep saturated blue ambient aura inspired by the cobalt portrait cover art.

## 3. Architecture — Approach A: Data-Driven Multi-World Theme Engine

Selected over hardcoded separate routes (Approach B) so future worlds like **Recipe for Nostalgia** require only adding a structured entry + `ReleaseTheme` object to `RELEASES` rather than duplicating page components.

### Data Model Extensions (`src/lib/types.ts`)
- Add `ReleaseTheme` interface attached to each `Release`:
  - `id`: `'monochrome' | 'cobalt' | 'nostalgia'`
  - `modeLabel`: short atmospheric label (e.g. `'Monochrome Edition'`, `'Cobalt World'`)
  - `bg`: page background hex
  - `surface`: card background hex
  - `surfaceElevated`: hover/highlighted surface hex
  - `border`: hairline border hex
  - `borderStrong`: active/focus border hex
  - `textPrimary`: main text hex
  - `textSecondary`: body text hex
  - `textMuted`: metadata/label hex
  - `accent`: primary interactive hex
  - `accentHover`: hover state hex
  - `accentText`: foreground text on accent buttons hex
  - `glowRgba`: radial ambient glow rgba string
  - `headingStyle`: `'geometric' | 'editorial'`
- Add `TeaserRelease` type for upcoming announced projects (`Recipe for Nostalgia`) so they render cleanly on the hub without creating empty `/releases/...` pages.

### Multi-Release Store & Redemption (`src/lib/store.ts`, `/api/redeem`, `/api/admin/batch`)
- `RELEASES` holds `[PROJECT_25_RELEASE, D1_RELEASE]` (ordered newest first: 2026 then 2024).
- `UPCOMING_RELEASES` holds `[RECIPE_FOR_NOSTALGIA_TEASER]`.
- Both `Project '25` and `D1` have full tracklists, lyrics, studio notes, credits, gallery items (referencing real project artwork), and physical editions (`ed_p25_card`, `ed_p25_relic`, `ed_d1_card`, `ed_d1_cd`).
- Pre-seeded demo physical units allow immediate testing of both worlds:
  - `p25-card-0427` (`ATLS-7K9D-4M2P`) -> unlocks `Project '25`
  - `p25-relic-0001` (`ATLS-GOLD-8899`) -> unlocks `Project '25`
  - `d1-card-0108` (`ATLS-BLUE-2024`) -> unlocks `D1`
  - `p25-card-0099` (`ATLS-CLAIMED-99`) -> pre-redeemed test unit
- `RedeemResult` and `/api/redeem` include `releaseId` so client entitlement (`localStorage` + `HttpOnly` cookie) binds cleanly to the exact album unlocked.
- Admin batch generator supports selecting both Release (`Project '25` / `D1`) and matching Edition, and prints **LUIGII_D1** on QR sheets.

## 4. Non-Goals / Constraints

- Preserve all existing backend mechanics (HMAC-SHA256 activation verification, rate limiting, HttpOnly cookies, admin auth `atlas2025`, batch CSV export, QR sheet printing, booking submission).
- Keep the site calm, uncluttered, and clear ("immersive but not doing too much").
- Do not fabricate a full `/releases/recipe-for-nostalgia` tracklist before the project exists — show it purely as a clean "Coming Next" horizon card.
- Ensure `next.config.mjs` remains JS (Windows SWC compatibility) and all UI changes remain covered by an updated end-to-end `test-suite.mjs`.
