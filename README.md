# LUIGII_D1 — Official Direct-to-Fan Website & Album Worlds

An independent music showcase and direct-to-fan album platform for **Luigii_D1**, built around distinct visual album worlds, collectible physical editions (Album Cards & THE RELIC USB-C), serialized QR gateways, and cryptographic activation codes.

---

## 1. Album Worlds Architecture

- **Project '25 (2026 · Latest Release)** — `/releases/project-25`
  - Monochrome obsidian & pure silver aesthetic inspired by the `PROJECT '25` cover art.
  - Wide-tracked geometric display typography (`Space Grotesk`), stripped-back contrast, 8 tracks, liner notes, and visual stills.
- **D1 (2024 · Debut World)** — `/releases/d1`
  - Saturated electric cobalt blue nocturnal atmosphere (`#030817` / `#3b82f6`) inspired by the blue-walled D1 cover portrait.
  - Intimate editorial serif typography (`Playfair Display`), 7 tracks, studio liner archive, and D1 physical card unlocks.
- **Recipe for Nostalgia (Coming Next)**
  - Understated upcoming world teaser featured on the homepage horizon.

---

## 2. Core Features

1. **Multi-World Theme Engine (`ReleaseTheme`)**: Shared album page and player dynamically adopt each release's palette, ambient glow, cover artwork, and typographic voice.
2. **Physical-Copy Redemption (`/redeem`, `/redeem/[publicId]`)**: Validates HMAC-SHA256 activation secrets and binds digital master access per `releaseId`.
3. **Interactive World Audio Player**: Ambient Web Audio synthesizer preview engine themed per world.
4. **Operations & Batch Admin (`/admin`)**: Multi-release batch minting, CSV export of one-time activation codes, live inventory tracking, and printable QR labels.
5. **Booking & Press Portal (`/booking`)**: Press kit details and validated performance/sync enquiry submission.

---

## 3. Getting Started

```bash
# Install dependencies
npm install

# Run production build
npm run build

# Start production server
npm start
```

### Key Local Routes & Demo Credentials

- **Homepage**: `http://localhost:3000`
- **Project '25 World (2026 · Monochrome)**: `http://localhost:3000/releases/project-25`
- **D1 World (2024 · Cobalt)**: `http://localhost:3000/releases/d1`
- **Card Redemption**: `http://localhost:3000/redeem`
  - Project '25 Card `#0427`: `p25-card-0427` / `ATLS-7K9D-4M2P`
  - Project '25 Relic `#0001`: `p25-relic-0001` / `ATLS-GOLD-8899`
  - D1 Cobalt Card `#0108`: `d1-card-0108` / `ATLS-BLUE-2024`
- **Admin Portal**: `http://localhost:3000/admin` (Password: `atlas2025`)
- **Booking & Press**: `http://localhost:3000/booking`

---

## 4. Verification

```bash
node test-suite.mjs
```

Runs automated checks across homepage worlds, `/releases/project-25`, `/releases/d1`, cover image assets, QR redemption security, booking API, admin authentication, and multi-release batch generation.
