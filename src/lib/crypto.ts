import crypto from 'crypto';

/**
 * Generates an unpredictable, cryptographically secure activation code.
 * Format: ATLS-XXXX-XXXX (e.g. ATLS-7K9D-4M2P)
 * Using characters that avoid visual confusion (no 0/O, 1/I/L)
 */
const CHARSET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export function generateActivationCode(): string {
  const bytes = crypto.randomBytes(8);
  let p1 = '';
  let p2 = '';
  for (let i = 0; i < 4; i++) {
    p1 += CHARSET[bytes[i] % CHARSET.length];
    p2 += CHARSET[bytes[i + 4] % CHARSET.length];
  }
  return `ATLS-${p1}-${p2}`;
}

/**
 * Generates a public unique identifier for the QR destination.
 * e.g., pub_7k9d2m4p9q
 */
export function generatePublicId(prefix: string = 'pub'): string {
  const randomHex = crypto.randomBytes(6).toString('hex');
  return `${prefix}_${randomHex}`;
}

/**
 * Hashes an activation code securely with a constant salt before database storage.
 * Codes are never stored plaintext.
 */
const SYSTEM_PEPPER = process.env.ACTIVATION_PEPPER || 'atlas_music_ecosystem_salt_secure_2025';

export function hashActivationCode(rawCode: string): string {
  const normalized = normalizeCode(rawCode);
  return crypto
    .createHmac('sha256', SYSTEM_PEPPER)
    .update(normalized)
    .digest('hex');
}

/**
 * Constant-time comparison to prevent timing attacks.
 */
export function verifyActivationCode(rawCode: string, storedHash: string): boolean {
  const computedHash = hashActivationCode(rawCode);
  const a = Buffer.from(computedHash, 'hex');
  const b = Buffer.from(storedHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Normalizes user-entered activation code:
 * Strips whitespace, hyphens, and converts to uppercase.
 */
export function normalizeCode(code: string): string {
  let cleaned = code.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleaned.startsWith('ATLS')) {
    cleaned = cleaned.slice(4);
  }
  return `ATLS-${cleaned.slice(0, 4)}-${cleaned.slice(4, 8)}`;
}
