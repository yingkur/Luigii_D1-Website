# THE ATLAS — Direct-to-Fan Music Ecosystem

An independent music distribution and digital album experience platform connecting physical collectible artifacts (Album Cards, Vinyl/CDs, THE RELIC) to personal, high-resolution digital album worlds via serialized QR codes and cryptographic activation secrets.

![THE ATLAS Visual Architecture](/images/ui-reference.jpg)

---

## 1. Product Vision

Music should be something listeners can discover, experience, collect, own, and share. Rejecting disposable streaming economics, **THE ATLAS** platform builds an unmediated sanctuary between artist and listener:

1. **The Album Card**: Debossed 400gsm cotton stock with metallic gold foil, unique serialized badge (e.g. `#0427`), companion optical disc artifact, and tamper-evident scratch activation code.
2. **THE RELIC**: Flagship USB-C artifact precision-milled from optical crystal on a volcanic obsidian stone plinth, unlocking 24-bit/96kHz master recordings and perpetual future expansions.
3. **The Digital Sanctuary (`/releases/[slug]`)**: Immersive browser-based album experience with custom waveform audio player, synchronized lyrics, high-resolution archival photography, studio journals, and production credits.
4. **Physical-Copy Redemption (`/redeem`)**: Secure physical-to-digital activation system that grants permanent album access without mandatory account walls.
5. **Release Management Portal (`/admin`)**: Operations center for generating production batches, exporting manufacturing CSV records, and printing serialized QR labels.
6. **Artist Infrastructure (`/booking`)**: Professional electronic press kit (EPK) distribution and validated performance/licensing booking system.

---

## 2. Visual Identity & Design System

The visual system translates the editorial language from the design reference into code:
- **Palette**: Deep obsidian charcoal (`#070707`), elevated slate (`#0e0e11`), and warm ivory (`#f5f0e8`) with metallic gold accents (`#c8a97e`).
- **Typography**: Editorial display serif (`Playfair Display`), clean interface sans-serif (`Inter`), and monospace data typography (`JetBrains Mono`).
- **Audio Architecture**: Custom ambient tone synthesizer with Web Audio API for organic soundscapes, waveform progress indicators, and volume attenuation.

---

## 3. Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI & Styling**: React 19, TypeScript, Tailwind CSS
- **Audio**: Web Audio API + HTML5 Audio Engine
- **Cryptography & Security**: Node Crypto SHA-256 HMAC with system pepper, timing-safe equality comparisons, rate-limiting guards, and HttpOnly session cookies
- **QR Generation**: `qrcode` with scalable data URI rendering and printable sheets
- **Database Architecture**: Relational PostgreSQL / Supabase architecture with complete in-memory fallback store

---

## 4. Getting Started

### Prerequisites
- Node.js v20+ or v22+
- npm v10+

### Installation & Run

```bash
# Clone and enter directory
cd LuigiiD1

# Install dependencies
npm install

# Run production build
npm run build

# Start production server
npm start
```

The application will be live at:
- **Homepage**: `http://localhost:3000`
- **Album Experience**: `http://localhost:3000/releases/the-threshold`
- **Card Redemption**: `http://localhost:3000/redeem`
- **Scanned QR Direct Gateway**: `http://localhost:3000/redeem/atls-card-0427`
- **Admin Portal**: `http://localhost:3000/admin` (Password: `atlas2025`)
- **Booking & Representation**: `http://localhost:3000/booking`

---

## 5. Verification User Journeys

### Test 1: Discovering the Music
1. Open `http://localhost:3000` to view the hero section, featured release, physical products, and artist philosophy.
2. Click **"Explore the Latest Release"** to enter the album portal.
3. In `/releases/the-threshold`, hit Play on the audio player or track 1 to experience the ambient audio engine.
4. Notice tracks 1–3 are open for public preview, while tracks 4–8 are exclusively reserved for physical copy holders.

### Test 2: Redeeming a Physical Card
1. Navigate to `http://localhost:3000/redeem`.
2. Click the quick-fill demo button for **Album Card #0427** (`atls-card-0427` / `ATLS-7K9D-4M2P`).
3. Click **"Claim Digital Entitlement"** to witness the confetti unlock celebration.
4. Click **"Enter Album Sanctuary"** — the album page now displays **"Master Access Unlocked (#0427)"** and unlocks all 8 tracks.

### Test 3: Security & Duplicate Prevention
1. Return to `/redeem` and select the **"Already Claimed (Test)"** preset.
2. Attempt redemption — the system atomically rejects the claim: `"This physical copy has already been redeemed."`
3. Try typing an invalid code `ATLS-WRONG-0000` — the server rejects the request with zero leaked timing data.

### Test 4: Manufacturing & Admin
1. Navigate to `http://localhost:3000/admin` and sign in with `atlas2025`.
2. Review real-time metrics for manufactured inventory and redemption velocity.
3. Switch to **"Manufacturing & Batches"** to create a batch of 25 units.
4. Click **"Download CSV"** for print manufacturing records.
5. Switch to **"Printable QR Labels"** to inspect high-contrast QR labels ready for print.
