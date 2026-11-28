# Environment Configuration Guide

## Overview

THE ATLAS is architected to operate out-of-the-box with zero mandatory external services using an isolated, in-memory development database and simulated cryptographic vault. In production, it integrates with Supabase (PostgreSQL + Auth + Storage) and Cloudflare R2 for master audio streaming.

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
# -----------------------------------------------------------------------------
# APPLICATION SETTINGS
# -----------------------------------------------------------------------------
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NODE_ENV=development

# -----------------------------------------------------------------------------
# SECURITY & CRYPTOGRAPHIC SECRETS
# -----------------------------------------------------------------------------
# Constant pepper used in HMAC-SHA256 activation code hashing
ACTIVATION_PEPPER=atlas_music_ecosystem_salt_secure_2025

# Administrator portal access password
ADMIN_PASSWORD=atlas2025

# -----------------------------------------------------------------------------
# SUPABASE PRODUCTION DATABASE (Optional)
# -----------------------------------------------------------------------------
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-secret-service-role-key

# -----------------------------------------------------------------------------
# CLOUDFLARE R2 AUDIO STORAGE (Optional)
# -----------------------------------------------------------------------------
R2_ACCOUNT_ID=your-cloudflare-account-id
R2_ACCESS_KEY_ID=your-r2-access-key-id
R2_SECRET_ACCESS_KEY=your-r2-secret-access-key
R2_BUCKET_NAME=atlas-audio-masters
R2_PUBLIC_DOMAIN=https://media.theatlas-music.com
```

---

## Security Invariants

1. **Activation Secrets**:
   - Stored exclusively as HMAC-SHA256 hashes in database records.
   - Never transmitted to clients, logged in analytics events, or encoded inside public QR URLs.
   - Plaintext codes are only exposed once during the administrative batch manufacturing CSV generation workflow.

2. **Session Cookies**:
   - `atlas_session_id`: Issued as an `HttpOnly`, `SameSite=Lax`, and `Secure` cookie upon successful physical copy redemption.
   - Binds album entitlements to the listener's browser without requiring username/password registration.

3. **Rate Limiting**:
   - Redemption endpoints enforce a burst limiter (10 attempts per minute per IP address) to eliminate brute-force search attacks against serial numbers or activation keys.
