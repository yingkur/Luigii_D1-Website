import {
  ArtistProfile,
  Release,
  PhysicalUnit,
  ProductionBatch,
  Entitlement,
  BookingEnquiry,
  Edition
} from './types';
import { ARTIST_DATA, FEATURED_RELEASE } from './constants';
import { hashActivationCode, generateActivationCode, generatePublicId } from './crypto';

// In-Memory persistent store for server operations (survives dev hot reloads in global scope)
interface DatabaseState {
  artist: ArtistProfile;
  releases: Release[];
  editions: Edition[];
  batches: ProductionBatch[];
  physicalUnits: PhysicalUnit[];
  entitlements: Entitlement[];
  bookings: BookingEnquiry[];
  analyticsEvents: Array<{ id: string; event: string; path: string; timestamp: string }>;
}

declare global {
  // eslint-disable-next-line no-var
  var __atlas_db: DatabaseState | undefined;
}

function initializeStore(): DatabaseState {
  if (global.__atlas_db) {
    return global.__atlas_db;
  }

  // Pre-seed known test units for the demo release
  const defaultBatchId = 'batch_init_001';
  const initialBatches: ProductionBatch[] = [
    {
      id: defaultBatchId,
      editionId: 'ed_card',
      releaseId: FEATURED_RELEASE.id,
      quantity: 50,
      batchCode: 'BATCH-2025-CARD-A',
      createdAt: new Date().toISOString(),
      notes: 'Initial production run of The Album Card'
    }
  ];

  // Specific demo units for testing the user journey:
  // Unit 1: Card #0427 (from the UI Reference Mockup!) with code ATLS-7K9D-4M2P
  const demoCode1 = 'ATLS-7K9D-4M2P';
  const unit1: PhysicalUnit = {
    id: 'unit_0427',
    publicId: 'atls-card-0427',
    serialNumber: '#0427',
    editionId: 'ed_card',
    releaseId: FEATURED_RELEASE.id,
    activationCodeHash: hashActivationCode(demoCode1),
    status: 'unredeemed',
    batchId: defaultBatchId,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  };

  // Unit 2: The Relic #0001 (Flagship VIP) with code ATLS-RELIC-0001
  const demoCode2 = 'ATLS-GOLD-8899';
  const unit2: PhysicalUnit = {
    id: 'unit_relic_001',
    publicId: 'atls-relic-0001',
    serialNumber: '#0001',
    editionId: 'ed_relic',
    releaseId: FEATURED_RELEASE.id,
    activationCodeHash: hashActivationCode(demoCode2),
    status: 'unredeemed',
    batchId: defaultBatchId,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  };

  // Unit 3: Already redeemed copy to test duplicate rejection
  const demoCode3 = 'ATLS-CLAIMED-99';
  const unit3: PhysicalUnit = {
    id: 'unit_claimed_0099',
    publicId: 'atls-card-0099',
    serialNumber: '#0099',
    editionId: 'ed_card',
    releaseId: FEATURED_RELEASE.id,
    activationCodeHash: hashActivationCode(demoCode3),
    status: 'redeemed',
    batchId: defaultBatchId,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    redeemedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    claimedBySession: 'demo-prior-session'
  };

  const initialUnits = [unit1, unit2, unit3];

  const db: DatabaseState = {
    artist: ARTIST_DATA,
    releases: [FEATURED_RELEASE],
    editions: FEATURED_RELEASE.editions,
    batches: initialBatches,
    physicalUnits: initialUnits,
    entitlements: [],
    bookings: [
      {
        id: 'bk_demo_01',
        name: 'Echoes Festival Curator',
        email: 'curator@echoesfestival.is',
        eventType: 'festival',
        date: '2025-09-14',
        location: 'Reykjavik, Iceland',
        budgetRange: '$10k - $25k',
        message: 'We would love to invite THE ATLAS for a sunset live performance featuring the full audio-visual installation.',
        status: 'reviewed',
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ],
    analyticsEvents: []
  };

  global.__atlas_db = db;
  return db;
}

export const db = initializeStore();

// Database queries & mutations with atomic guards

export function getArtistProfile(): ArtistProfile {
  return db.artist;
}

export function updateArtistProfile(profile: Partial<ArtistProfile>): ArtistProfile {
  db.artist = { ...db.artist, ...profile };
  return db.artist;
}

export function getReleaseBySlug(slug: string): Release | undefined {
  return db.releases.find((r) => r.slug === slug);
}

export function getAllReleases(): Release[] {
  return db.releases;
}

export function getPhysicalUnitByPublicId(publicId: string): PhysicalUnit | undefined {
  return db.physicalUnits.find((u) => u.publicId.toLowerCase() === publicId.toLowerCase());
}

export function getAllPhysicalUnits(): PhysicalUnit[] {
  return db.physicalUnits;
}

export function getAllBatches(): ProductionBatch[] {
  return db.batches;
}

export function getAllBookings(): BookingEnquiry[] {
  return db.bookings;
}

export function createBookingEnquiry(enquiry: Omit<BookingEnquiry, 'id' | 'createdAt' | 'status'>): BookingEnquiry {
  const newBooking: BookingEnquiry = {
    ...enquiry,
    id: `bk_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  db.bookings.unshift(newBooking);
  return newBooking;
}

/**
 * Creates a new manufacturing batch of physical units.
 * Returns the created units alongside their raw one-time activation codes
 * (for CSV export / label printing).
 */
export function createBatchWithUnits(
  editionId: string,
  releaseId: string,
  quantity: number,
  notes: string = ''
): { batch: ProductionBatch; generatedCredentials: Array<{ serial: string; publicId: string; activationCode: string }> } {
  const batchId = `batch_${Date.now()}`;
  const batchCode = `BATCH-${new Date().getFullYear()}-${editionId.toUpperCase().slice(0, 4)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const batch: ProductionBatch = {
    id: batchId,
    editionId,
    releaseId,
    quantity,
    batchCode,
    createdAt: new Date().toISOString(),
    notes
  };

  db.batches.unshift(batch);

  const existingCount = db.physicalUnits.filter((u) => u.editionId === editionId).length;
  const generatedCredentials: Array<{ serial: string; publicId: string; activationCode: string }> = [];

  for (let i = 1; i <= quantity; i++) {
    const serialNumber = `#${String(existingCount + i).padStart(4, '0')}`;
    const publicId = `${editionId}-${String(existingCount + i).padStart(4, '0')}-${generatePublicId('qr')}`;
    const rawActivationCode = generateActivationCode();
    const hash = hashActivationCode(rawActivationCode);

    const unit: PhysicalUnit = {
      id: `unit_${Date.now()}_${i}`,
      publicId,
      serialNumber,
      editionId,
      releaseId,
      activationCodeHash: hash,
      status: 'unredeemed',
      batchId,
      createdAt: new Date().toISOString()
    };

    db.physicalUnits.unshift(unit);
    generatedCredentials.push({
      serial: serialNumber,
      publicId,
      activationCode: rawActivationCode
    });
  }

  // Update edition manufactured count
  const edition = db.editions.find((e) => e.id === editionId);
  if (edition) {
    edition.unitsManufactured += quantity;
  }

  return { batch, generatedCredentials };
}

/**
 * Atomic redemption operation.
 */
export interface RedeemResult {
  success: boolean;
  error?: string;
  releaseSlug?: string;
  releaseTitle?: string;
  serialNumber?: string;
  editionName?: string;
}

export function redeemUnit(
  publicId: string,
  activationCode: string,
  sessionId: string
): RedeemResult {
  const unit = getPhysicalUnitByPublicId(publicId);

  if (!unit) {
    return {
      success: false,
      error: 'Invalid QR identifier. Please verify the code on your physical product.'
    };
  }

  if (unit.status === 'redeemed') {
    return {
      success: false,
      error: 'This physical copy has already been redeemed.'
    };
  }

  if (unit.status === 'revoked') {
    return {
      success: false,
      error: 'This unit credential has been deactivated.'
    };
  }

  // Verify hash
  const computedHash = hashActivationCode(activationCode);
  if (computedHash !== unit.activationCodeHash) {
    return {
      success: false,
      error: 'Incorrect activation code. Please check your scratch card carefully.'
    };
  }

  // Atomic state change
  unit.status = 'redeemed';
  unit.redeemedAt = new Date().toISOString();
  unit.claimedBySession = sessionId;

  const release = db.releases.find((r) => r.id === unit.releaseId);
  const edition = db.editions.find((e) => e.id === unit.editionId);

  if (edition) {
    edition.unitsRedeemed += 1;
  }

  // Grant entitlement to the session
  const entitlement: Entitlement = {
    id: `ent_${Date.now()}`,
    sessionId,
    releaseId: unit.releaseId,
    editionType: edition?.productType || 'album_card',
    unitSerial: unit.serialNumber,
    grantedAt: new Date().toISOString()
  };

  db.entitlements.push(entitlement);

  return {
    success: true,
    releaseSlug: release?.slug || 'the-threshold',
    releaseTitle: release?.title || 'The Threshold',
    serialNumber: unit.serialNumber,
    editionName: edition?.name || 'Physical Edition'
  };
}

/**
 * Checks if a session has an active entitlement for a release.
 */
export function hasEntitlementForRelease(sessionId: string | undefined, releaseId: string): boolean {
  if (!sessionId) return false;
  return db.entitlements.some((e) => e.sessionId === sessionId && e.releaseId === releaseId);
}

export function getSessionEntitlements(sessionId: string | undefined): Entitlement[] {
  if (!sessionId) return [];
  return db.entitlements.filter((e) => e.sessionId === sessionId);
}
