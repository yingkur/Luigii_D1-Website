export interface ArtistProfile {
  name: string;
  tagline: string;
  bio: string;
  extendedBio: string[];
  philosophy: string;
  avatarUrl: string;
  heroImageUrl: string;
  aboutImageUrl: string;
  bookingEmail: string;
  socials: {
    spotify: string;
    appleMusic: string;
    instagram: string;
    x: string;
    bandcamp: string;
    youtube: string;
  };
}

export interface ReleaseTheme {
  id: 'monochrome' | 'cobalt' | 'nostalgia';
  modeLabel: string;
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentText: string;
  glowRgba: string;
  secondaryGlowRgba: string;
  headingStyle: 'geometric' | 'editorial';
}

export interface TeaserRelease {
  id: string;
  slug: string;
  title: string;
  statusLabel: string;
  description: string;
  yearLabel: string;
  accentColor: string;
}

export interface TrackCredit {
  role: string;
  name: string;
}

export interface Track {
  id: string;
  trackNumber: number;
  title: string;
  duration: string;
  durationSeconds: number;
  audioUrl?: string; // Empty demo fixtures supported
  lyrics: string[];
  description: string;
  isPublicPreview: boolean;
  requiresEntitlement: boolean;
  credits: TrackCredit[];
}

export interface AlbumContentItem {
  id: string;
  type: 'gallery' | 'note' | 'video' | 'download';
  title: string;
  content: string;
  caption?: string;
  mediaUrl?: string;
  date?: string;
  requiresEntitlement: boolean;
}

export interface Edition {
  id: string;
  releaseId: string;
  name: string;
  productType: 'album_card' | 'cd_edition' | 'the_relic' | 'vinyl';
  badge: string;
  description: string;
  extendedDescription: string;
  features: string[];
  priceFormatted: string;
  priceCents: number;
  editionLimit?: number;
  unitsManufactured: number;
  unitsRedeemed: number;
  imageUrl: string;
  available: boolean;
}

export interface Release {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  artistName: string;
  releaseYear: number;
  trackCount: number;
  totalDuration: string;
  description: string;
  personalNote: string;
  coverImageUrl: string;
  heroBannerUrl: string;
  theme: ReleaseTheme;
  tracks: Track[];
  credits: TrackCredit[];
  content: AlbumContentItem[];
  editions: Edition[];
}

export interface PhysicalUnit {
  id: string;
  publicId: string; // e.g. "p25-card-0427"
  serialNumber: string; // e.g. "#0427"
  editionId: string;
  releaseId: string;
  activationCodeHash: string; // stored hashed, never plaintext
  status: 'unredeemed' | 'redeemed' | 'revoked';
  batchId: string;
  createdAt: string;
  redeemedAt?: string;
  claimedBySession?: string;
}

export interface ProductionBatch {
  id: string;
  editionId: string;
  releaseId: string;
  quantity: number;
  batchCode: string;
  createdAt: string;
  notes: string;
}

export interface Entitlement {
  id: string;
  sessionId: string;
  releaseId: string;
  editionType: string;
  unitSerial: string;
  grantedAt: string;
}

export interface BookingEnquiry {
  id: string;
  name: string;
  email: string;
  eventType: 'concert' | 'festival' | 'private_event' | 'licensing' | 'press' | 'other';
  date?: string;
  location: string;
  budgetRange?: string;
  message: string;
  status: 'pending' | 'reviewed' | 'responded';
  createdAt: string;
}

export interface AudioPlaybackState {
  currentTrackIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
}
