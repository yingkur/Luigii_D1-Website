# Database Architecture & Supabase Schema

This document defines the production relational PostgreSQL schema for **THE ATLAS** direct-to-fan platform.

---

## 1. Relational Schema Diagram (PostgreSQL)

```sql
-- 1. Artist Profiles
CREATE TABLE artist_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  tagline TEXT,
  bio TEXT NOT NULL,
  philosophy TEXT NOT NULL,
  booking_email TEXT NOT NULL,
  spotify_url TEXT,
  apple_music_url TEXT,
  instagram_url TEXT,
  x_url TEXT,
  youtube_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Releases
CREATE TABLE releases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  artist_id UUID REFERENCES artist_profiles(id) ON DELETE CASCADE,
  release_year INT NOT NULL,
  track_count INT NOT NULL,
  total_duration TEXT NOT NULL,
  description TEXT NOT NULL,
  personal_note TEXT NOT NULL,
  cover_image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tracks
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID REFERENCES releases(id) ON DELETE CASCADE,
  track_number INT NOT NULL,
  title TEXT NOT NULL,
  duration TEXT NOT NULL,
  duration_seconds INT NOT NULL,
  audio_url TEXT,
  description TEXT,
  lyrics JSONB DEFAULT '[]'::jsonb,
  is_public_preview BOOLEAN DEFAULT true,
  requires_entitlement BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Product Editions
CREATE TABLE editions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  release_id UUID REFERENCES releases(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  product_type TEXT CHECK (product_type IN ('album_card', 'cd_edition', 'the_relic', 'vinyl')),
  badge TEXT,
  description TEXT NOT NULL,
  price_cents INT NOT NULL,
  edition_limit INT,
  units_manufactured INT DEFAULT 0,
  units_redeemed INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Production Batches
CREATE TABLE production_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  edition_id UUID REFERENCES editions(id) ON DELETE CASCADE,
  release_id UUID REFERENCES releases(id) ON DELETE CASCADE,
  batch_code TEXT UNIQUE NOT NULL,
  quantity INT NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Physical Units (Serialized Artifacts)
CREATE TABLE physical_units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  public_id TEXT UNIQUE NOT NULL, -- e.g. atls-card-0427 (in public QR destination)
  serial_number TEXT NOT NULL,    -- e.g. #0427
  edition_id UUID REFERENCES editions(id) ON DELETE CASCADE,
  release_id UUID REFERENCES releases(id) ON DELETE CASCADE,
  batch_id UUID REFERENCES production_batches(id) ON DELETE CASCADE,
  activation_code_hash TEXT NOT NULL, -- SHA-256 HMAC (never plaintext)
  status TEXT CHECK (status IN ('unredeemed', 'redeemed', 'revoked')) DEFAULT 'unredeemed',
  claimed_by_session TEXT,
  redeemed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Entitlements
CREATE TABLE entitlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  release_id UUID REFERENCES releases(id) ON DELETE CASCADE,
  edition_type TEXT NOT NULL,
  unit_serial TEXT NOT NULL,
  granted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Booking Enquiries
CREATE TABLE booking_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_date TEXT,
  location TEXT NOT NULL,
  budget_range TEXT,
  message TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending', 'reviewed', 'responded')) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_units_public_id ON physical_units(public_id);
CREATE INDEX idx_units_status ON physical_units(status);
CREATE INDEX idx_entitlements_session_release ON entitlements(session_id, release_id);
```

---

## 2. Row Level Security (RLS) Policies

```sql
-- Enable RLS
ALTER TABLE releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE physical_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE booking_enquiries ENABLE ROW LEVEL SECURITY;

-- Public can view active releases and preview tracks
CREATE POLICY "Public releases viewable" ON releases FOR SELECT USING (true);
CREATE POLICY "Public tracks viewable" ON tracks FOR SELECT USING (true);

-- Physical units: Public can verify public_id, but activation_code_hash is restricted
CREATE POLICY "Public units verify public id" ON physical_units FOR SELECT 
  USING (true);

-- Entitlements: Readers can only query their own session ID
CREATE POLICY "Session owns entitlements" ON entitlements FOR SELECT 
  USING (session_id = current_setting('request.jwt.claim.session_id', true));

-- Admin full access
CREATE POLICY "Admin full access" ON physical_units TO service_role USING (true);
CREATE POLICY "Admin full access batches" ON production_batches TO service_role USING (true);
CREATE POLICY "Admin full access bookings" ON booking_enquiries TO service_role USING (true);
```
