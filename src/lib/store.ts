import {
  ArtistProfile,
  Release,
  PhysicalUnit,
  ProductionBatch,
  Entitlement,
  BookingEnquiry,
  Edition
} from './types';
import { ARTIST_DATA, PROJECT_25_RELEASE, D1_RELEASE, RELEASES } from './constants';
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
  var __luigiid1_db: DatabaseState | undefined;
}

function initializeStore(): DatabaseState {
  if (global.__luigiid1_db) {
    return global.__luigiid1_db;
  }

  const allEditions = RELEASES.flatMap((r) => r.editions);

  const p25BatchId = 'batch_p25_001';
  const d1BatchId = 'batch_d1_001';
  const initialBatches: ProductionBatch[] = [
    {
      id: p25BatchId,
      editionId: 'ed_p25_card',
      releaseId: PROJECT_25_RELEASE.id,
      quantity: 50,
      batchCode: 'BATCH-2026-P25-CARD-A',
      createdAt: new Date().toISOString(),
      notes: "Initial monochrome card run for Project '25"
    },
    {
      id: d1BatchId,
      editionId: 'ed_d1_card',
      releaseId: D1_RELEASE.id,
      quantity: 30,
      batchCode: 'BATCH-2024-D1-CARD-A',
      createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
      notes: 'Archival cobalt edition run for D1'
    }
  ];

  // Pre-seeded test & showcase units across both worlds:
  // Unit 1: Project '25 Card #0427 -> ATLS-7K9D-4M2P
  const unit1: PhysicalUnit = {
    id: 'unit_p25_0427',
    publicId: 'p25-card-0427',
    serialNumber: '#0427',
    editionId: 'ed_p25_card',
    releaseId: PROJECT_25_RELEASE.id,
    activationCodeHash: hashActivationCode('ATLS-7K9D-4M2P'),
    status: 'unredeemed',
    batchId: p25BatchId,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  };

  // Unit 2: Project '25 THE RELIC #0001 -> ATLS-GOLD-8899
  const unit2: PhysicalUnit = {
    id: 'unit_p25_relic_001',
    publicId: 'p25-relic-0001',
    serialNumber: '#0001',
    editionId: 'ed_p25_relic',
    releaseId: PROJECT_25_RELEASE.id,
    activationCodeHash: hashActivationCode('ATLS-GOLD-8899'),
    status: 'unredeemed',
    batchId: p25BatchId,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  };

  // Unit 3: D1 Cobalt Album Card #0108 -> ATLS-BLUE-2024
  const unit3: PhysicalUnit = {
    id: 'unit_d1_0108',
    publicId: 'd1-card-0108',
    serialNumber: '#0108',
    editionId: 'ed_d1_card',
    releaseId: D1_RELEASE.id,
    activationCodeHash: hashActivationCode('ATLS-BLUE-2024'),
    status: 'unredeemed',
    batchId: d1BatchId,
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
  };

  // Unit 4: Already redeemed copy to test duplicate rejection
  const unit4: PhysicalUnit = {
    id: 'unit_claimed_0099',
    publicId: 'p25-card-0099',
    serialNumber: '#0099',
    editionId: 'ed_p25_card',
    releaseId: PROJECT_25_RELEASE.id,
    activationCodeHash: hashActivationCode('ATLS-CLAIMED-99'),
    status: 'redeemed',
    batchId: p25BatchId,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    redeemedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    claimedBySession: 'demo-prior-session'
  };

  const initialUnits = [unit1, unit2, unit3, unit4];

  const db: DatabaseState = {
    artist: ARTIST_DATA,
    releases: RELEASES,
    editions: allEditions,
    batches: initialBatches,
    physicalUnits: initialUnits,
    entitlements: [],
    bookings: [
      {
        id: 'bk_demo_01',
        name: 'Lagos Independent Sound Showcase',
        email: 'bookings@independent-sound.org',
        eventType: 'festival',
        date: '2026-10-18',
        location: 'Lagos / London',
        budgetRange: '$10k - $25k',
        message: "We would love to host Luigii_D1 for a live audiovisual set bridging D1 and Project '25.",
        status: 'reviewed',
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ],
    analyticsEvents: []
  };

  global.__luigiid1_db = db;
  return db;
}

export const db = initializeStore();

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
  const batchCode = `BATCH-${new Date().getFullYear()}-${editionId.replace('ed_', '').toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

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

  const edition = db.editions.find((e) => e.id === editionId);
  if (edition) {
    edition.unitsManufactured += quantity;
  }

  return { batch, generatedCredentials };
}

export interface RedeemResult {
  success: boolean;
  error?: string;
  releaseId?: string;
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

  const computedHash = hashActivationCode(activationCode);
  if (computedHash !== unit.activationCodeHash) {
    return {
      success: false,
      error: 'Incorrect activation code. Please check your scratch card carefully.'
    };
  }

  unit.status = 'redeemed';
  unit.redeemedAt = new Date().toISOString();
  unit.claimedBySession = sessionId;

  const release = db.releases.find((r) => r.id === unit.releaseId);
  const edition = db.editions.find((e) => e.id === unit.editionId);

  if (edition) {
    edition.unitsRedeemed += 1;
  }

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
    releaseId: release?.id || unit.releaseId,
    releaseSlug: release?.slug || PROJECT_25_RELEASE.slug,
    releaseTitle: release?.title || PROJECT_25_RELEASE.title,
    serialNumber: unit.serialNumber,
    editionName: edition?.name || 'Physical Edition'
  };
}

export function hasEntitlementForRelease(sessionId: string | undefined, releaseId: string): boolean {
  if (!sessionId) return false;
  return db.entitlements.some((e) => e.sessionId === sessionId && e.releaseId === releaseId);
}

export function getSessionEntitlements(sessionId: string | undefined): Entitlement[] {
  if (!sessionId) return [];
  return db.entitlements.filter((e) => e.sessionId === sessionId);
}
