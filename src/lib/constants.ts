import { ArtistProfile, Release, TeaserRelease } from './types';

export const ARTIST_DATA: ArtistProfile = {
  name: 'Luigii_D1',
  tagline: 'Two sonic worlds. Direct to the listener.',
  bio: 'Each project is built as its own room — its own color, stillness, and pulse. Hold the physical artifact, unlock the world inside.',
  extendedBio: [
    'Luigii_D1 builds cohesive, self-contained musical worlds that bridge tactile physical editions and direct digital listening. Every release carries a distinct visual atmosphere — stripped of streaming clutter so the listener steps directly inside the project.',
    'Starting with the nocturnal cobalt blue depths of D1 (2024) and evolving into the stark, monochrome contrast of Project \'25 (2026), the catalog treats every album as an architecture of sound, light, and lived memory.',
    'Physical editions — from serialized Album Cards to limited THE RELIC USB-C drives — act as permanent keys into uncompressed audio, lyrics, visuals, and private studio notes.'
  ],
  philosophy: 'Music deserves a room of its own — collect it, unlock it, and live inside it.',
  avatarUrl: '/images/project25-cover.jpg',
  heroImageUrl: '/images/project25-cover.jpg',
  aboutImageUrl: '/images/d1-cover.jpg',
  bookingEmail: 'booking@luigiid1.com',
  socials: {
    spotify: 'https://spotify.com',
    appleMusic: 'https://music.apple.com',
    instagram: 'https://instagram.com',
    x: 'https://x.com',
    bandcamp: 'https://bandcamp.com',
    youtube: 'https://youtube.com',
  },
};

export const PROJECT_25_RELEASE: Release = {
  id: 'rel_project_25',
  slug: 'project-25',
  title: "Project '25",
  subtitle: 'Sharp contrast. Unfiltered momentum.',
  artistName: 'Luigii_D1',
  releaseYear: 2026,
  trackCount: 8,
  totalDuration: '31 min',
  description:
    'The latest chapter from Luigii_D1. Framed in crisp monochrome light and shadow — stripped back, disciplined, and direct. Eight tracks capturing focus under pressure.',
  personalNote:
    "Project '25 is everything unnecessary cut away. Just crisp drums, cold air, and the version of myself that stopped waiting for permission. Appreciate everyone holding a piece of this.",
  coverImageUrl: '/images/project25-cover.jpg',
  heroBannerUrl: '/images/project25-cover.jpg',
  theme: {
    id: 'monochrome',
    modeLabel: 'Monochrome World · 2026',
    bg: '#050505',
    surface: '#0d0d0e',
    surfaceElevated: '#151517',
    border: '#232326',
    borderStrong: '#3f3f46',
    textPrimary: '#fafafa',
    textSecondary: '#b4b4bb',
    textMuted: '#71717a',
    accent: '#ffffff',
    accentHover: '#e4e4e7',
    accentText: '#050505',
    glowRgba: 'rgba(255, 255, 255, 0.12)',
    secondaryGlowRgba: 'rgba(161, 161, 170, 0.08)',
    headingStyle: 'geometric',
  },
  tracks: [
    {
      id: 'p25_trk_01',
      trackNumber: 1,
      title: 'Static Arrival',
      duration: '3:18',
      durationSeconds: 198,
      audioUrl: '/audio/p25-01.mp3',
      description: 'Subtle tape hiss breaks into crisp 808 percussion and dry, upfront vocal cadence.',
      lyrics: [
        'White light cutting across the concrete floor',
        'No color left to hide behind anymore',
        'Suit zipped high, arms locked in place',
        'Moving at my own pace',
        '',
        'Twenty-five stamped on the frame',
        'Nothing borrowed, nothing tame'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Writing', name: 'Luigii_D1' },
        { role: 'Production', name: 'Luigii_D1' },
        { role: 'Mastering', name: 'Monochrome Audio Lab' }
      ]
    },
    {
      id: 'p25_trk_02',
      trackNumber: 2,
      title: 'Diagonal',
      duration: '3:44',
      durationSeconds: 224,
      audioUrl: '/audio/p25-02.mp3',
      description: 'Sparse piano stabs shadowed by hard-hitting drums and sharp pocket flows.',
      lyrics: [
        'Light leak diagonal across the lens',
        'Where one season closes and the next begins',
        'Every silhouette sharpened in grey',
        'Built to stay, built to stay'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Arrangement', name: 'Luigii_D1' },
        { role: 'Mixing', name: 'Studio 25' }
      ]
    },
    {
      id: 'p25_trk_03',
      trackNumber: 3,
      title: 'Flight Suit',
      duration: '3:52',
      durationSeconds: 232,
      audioUrl: '/audio/p25-03.mp3',
      description: 'Driving bassline and metallic synth textures built for late-night transit.',
      lyrics: [
        'Concrete courtyard, noon sky bright',
        'Seeing everything in black and white',
        'Zero distractions inside the visor',
        'Growing quieter, growing wiser'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Synths', name: 'Luigii_D1' },
        { role: 'Drum Programming', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'p25_trk_04',
      trackNumber: 4,
      title: 'Paper & Ink',
      duration: '4:10',
      durationSeconds: 250,
      description: 'An unfiltered studio confession over warm bass and stripped percussion. Unlocked exclusively with a physical edition.',
      lyrics: [
        'Black ink bleeding through heavy stock',
        'Counted every second on the studio clock',
        'If you hold this card then you hold the key',
        'Direct line straight from me'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Writing', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'p25_trk_05',
      trackNumber: 5,
      title: 'Still Frame',
      duration: '3:36',
      durationSeconds: 216,
      description: 'Minimalist nocturnal interlude anchored by analog pads and distant crowd recordings.',
      lyrics: [
        '[Spoken reflections over analog sub-bass]'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Field Recording & Keys', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'p25_trk_06',
      trackNumber: 6,
      title: 'Silver Print',
      duration: '4:02',
      durationSeconds: 242,
      description: 'Atmospheric layered vocals and crisp hi-hat rolls echoing the darkroom process.',
      lyrics: [
        'Wait for the image to rise in the tray',
        'Nothing real ever rushes away'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Production', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'p25_trk_07',
      trackNumber: 7,
      title: 'No Filter',
      duration: '3:55',
      durationSeconds: 235,
      description: 'High-energy centerpiece pushing crisp monochrome minimalism to maximum impact.',
      lyrics: [
        'High contrast, no blur in the frame',
        'Remember every face, remember every name'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Production', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'p25_trk_08',
      trackNumber: 8,
      title: '25 Outro',
      duration: '4:23',
      durationSeconds: 263,
      description: 'Closing reflection. Synths slowly recede into open room ambience.',
      lyrics: [
        'Step out the doorway into daylight',
        'Everything ahead looking clear in sight'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals, Synths & Arrangement', name: 'Luigii_D1' }
      ]
    }
  ],
  credits: [
    { role: 'Artist & Executive Vision', name: 'Luigii_D1' },
    { role: 'Production & Writing', name: 'Luigii_D1' },
    { role: 'Creative Direction', name: 'Monochrome Studio' },
    { role: 'Photography', name: "Project '25 Archive" },
    { role: 'Physical Artifact Press', name: 'Direct-to-Fan Press' }
  ],
  content: [
    {
      id: 'p25_cnt_01',
      type: 'gallery',
      title: "Project '25 — Monochrome Contact Sheet",
      content: 'Unedited black-and-white frames from the flight-suit courtyard shoot, studying harsh midday architecture and diagonal lens flare.',
      caption: 'Monochrome Session · 2026',
      mediaUrl: '/images/project25-cover.jpg',
      requiresEntitlement: true
    },
    {
      id: 'p25_cnt_02',
      type: 'note',
      title: 'Session Log: Stripping Back the Noise',
      content: "After living inside the saturated blue world of D1, Project '25 demanded discipline and clarity. Every track was built around space — letting silence hit just as hard as the 808.",
      date: 'January 2026',
      requiresEntitlement: false
    },
    {
      id: 'p25_cnt_03',
      type: 'video',
      title: "Inside Project '25 (Studio Vignette)",
      content: 'Short monochrome rehearsal cut walking through the vocal booth setup, drum programming, and final sequence order.',
      caption: 'Unlocked with Physical Edition',
      mediaUrl: '/images/project25-cover.jpg',
      requiresEntitlement: true
    },
    {
      id: 'p25_cnt_04',
      type: 'download',
      title: "Project '25 Master Audio (24-bit FLAC) + Lyric Sheet",
      content: 'Full lossless audio masters alongside the monochrome digital booklet and cover contact stills.',
      caption: 'Lossless Archive · Project \'25',
      requiresEntitlement: true
    }
  ],
  editions: [
    {
      id: 'ed_p25_card',
      releaseId: 'rel_project_25',
      name: "Project '25 Album Card",
      productType: 'album_card',
      badge: 'Monochrome Card',
      description: 'Matte black heavyweight collectible card unlocking the monochrome world.',
      extendedDescription: 'Printed on 400gsm matte obsidian card stock with silver foil serial numbering and a tamper-sealed activation code on the back.',
      features: [
        'Serialized monochrome edition (#0001 - #1000)',
        'Silver foil PROJECT \'25 typography',
        'Direct QR link to /releases/project-25',
        'Full lossless audio + gallery unlock'
      ],
      priceFormatted: '$18',
      priceCents: 1800,
      editionLimit: 1000,
      unitsManufactured: 500,
      unitsRedeemed: 214,
      imageUrl: '/images/project25-cover.jpg',
      available: true
    },
    {
      id: 'ed_p25_relic',
      releaseId: 'rel_project_25',
      name: "THE RELIC — '25 Edition",
      productType: 'the_relic',
      badge: 'Flagship USB-C',
      description: 'Precision optical USB-C artifact preloaded with Project \'25 masters.',
      extendedDescription: 'Milled metal and crystal USB-C drive loaded with 24-bit WAV/FLAC files, stems, and your permanent Project \'25 digital key.',
      features: [
        'Solid 64GB USB-C archival drive',
        'Serialized monochrome crystal enclosure',
        '24-bit lossless masters & instrumentals',
        'Perpetual digital portal key'
      ],
      priceFormatted: '$95',
      priceCents: 9500,
      editionLimit: 250,
      unitsManufactured: 150,
      unitsRedeemed: 64,
      imageUrl: '/images/project25-cover.jpg',
      available: true
    }
  ]
};

export const D1_RELEASE: Release = {
  id: 'rel_d1_2024',
  slug: 'd1',
  title: 'D1',
  subtitle: 'Deep blue solitude. Where the sound began.',
  artistName: 'Luigii_D1',
  releaseYear: 2024,
  trackCount: 7,
  totalDuration: '26 min',
  description:
    'The 2024 debut world by Luigii_D1. Submerged in electric cobalt light — intimate melodies, late-night introspection, and raw foundation.',
  personalNote:
    'D1 was built in small rooms lit by one blue bulb. It is the origin point — every vulnerability, question, and midnight demo kept intact.',
  coverImageUrl: '/images/d1-cover.jpg',
  heroBannerUrl: '/images/d1-cover.jpg',
  theme: {
    id: 'cobalt',
    modeLabel: 'Cobalt World · 2024',
    bg: '#030817',
    surface: '#07112b',
    surfaceElevated: '#0c1a3d',
    border: '#172554',
    borderStrong: '#1d4ed8',
    textPrimary: '#f0f6ff',
    textSecondary: '#bfdbfe',
    textMuted: '#60a5fa',
    accent: '#3b82f6',
    accentHover: '#60a5fa',
    accentText: '#030817',
    glowRgba: 'rgba(37, 99, 235, 0.28)',
    secondaryGlowRgba: 'rgba(59, 130, 246, 0.16)',
    headingStyle: 'editorial',
  },
  tracks: [
    {
      id: 'd1_trk_01',
      trackNumber: 1,
      title: 'Blue Wall',
      duration: '3:28',
      durationSeconds: 208,
      audioUrl: '/audio/d1-01.mp3',
      description: 'Opening nocturnal synth chords bathed in tape warmth and intimate vocal proximity.',
      lyrics: [
        'Back against the painted cobalt wall',
        'Listening to the quiet after all',
        'Shadows leaning left across the floor',
        'Waiting on something more'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Production', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_02',
      trackNumber: 2,
      title: 'Ultraviolet',
      duration: '3:51',
      durationSeconds: 231,
      audioUrl: '/audio/d1-02.mp3',
      description: 'Liquid electric piano layers gliding over unhurried pocket drums.',
      lyrics: [
        'Everything washed inside the blue glow',
        'Moving slow, moving slow',
        'Thoughts heavier when the city sleeps',
        'Promises only midnight keeps'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Keys', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_03',
      trackNumber: 3,
      title: 'Submerged',
      duration: '3:15',
      durationSeconds: 195,
      audioUrl: '/audio/d1-03.mp3',
      description: 'Deep sub-bass pulse and reverb-drenched ad-libs capturing late-night weight.',
      lyrics: [
        'Deep end silence ringing clear',
        'No one else inside here'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals & Production', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_04',
      trackNumber: 4,
      title: 'Day One',
      duration: '4:04',
      durationSeconds: 244,
      description: 'Foundational verse tracing the very beginning of Luigii_D1. Unlocked with D1 physical copy.',
      lyrics: [
        'Day one notebooks on the bed',
        'Every word left unsaid',
        'Now it lives inside the blue room forever'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Writing', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_05',
      trackNumber: 5,
      title: '2 AM Frequency',
      duration: '3:42',
      durationSeconds: 222,
      description: 'Voice memo fragments woven into lush cobalt pads.',
      lyrics: [
        '[Late-night phone memo & analog synth swells]'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Synthesis', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_06',
      trackNumber: 6,
      title: 'Tideline',
      duration: '3:58',
      durationSeconds: 238,
      description: 'Melodic peak of D1 balancing vulnerability and quiet conviction.',
      lyrics: [
        'Water rising right up to the chin',
        'Learn to breathe and begin again'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Arrangement', name: 'Luigii_D1' }
      ]
    },
    {
      id: 'd1_trk_07',
      trackNumber: 7,
      title: 'Out of the Blue',
      duration: '4:12',
      durationSeconds: 252,
      description: 'Warm, lingering closer pointing ahead toward future eras.',
      lyrics: [
        'Leave the blue light burning at the door',
        'Thank you for listening before'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Production', name: 'Luigii_D1' }
      ]
    }
  ],
  credits: [
    { role: 'Artist & Executive Producer', name: 'Luigii_D1' },
    { role: 'Cover Portrait & Lighting', name: 'D1 Visual Archive' },
    { role: 'Mastering', name: 'Direct Master Lab' }
  ],
  content: [
    {
      id: 'd1_cnt_01',
      type: 'gallery',
      title: 'The Blue Room Portraits',
      content: 'Original saturated cobalt portrait series framing the visual language of D1.',
      caption: 'Cobalt Session · 2024',
      mediaUrl: '/images/d1-cover.jpg',
      requiresEntitlement: true
    },
    {
      id: 'd1_cnt_02',
      type: 'note',
      title: 'D1 Liner Note (2024)',
      content: 'D1 was created before there was a blueprint — seven tracks recorded directly from emotion and late-night experimentation. Blue was the only color that felt honest to how those nights sounded.',
      date: '2024 Archive',
      requiresEntitlement: false
    },
    {
      id: 'd1_cnt_03',
      type: 'download',
      title: 'D1 Complete Master Pack (FLAC + Cover Monograph)',
      content: 'Uncompressed studio audio files paired with high-resolution D1 cobalt portrait stills.',
      caption: 'Lossless Archive · D1',
      requiresEntitlement: true
    }
  ],
  editions: [
    {
      id: 'ed_d1_card',
      releaseId: 'rel_d1_2024',
      name: 'D1 Cobalt Album Card',
      productType: 'album_card',
      badge: 'Archival Card',
      description: 'Deep cobalt matte collectible card unlocking the D1 vault.',
      extendedDescription: 'Limited debut archive card finished in rich electric blue with serialized numbering and direct QR gateway into D1.',
      features: [
        'Serialized debut print (#0001 - #500)',
        'Electric cobalt foil-stamped finish',
        'Direct QR link to /releases/d1',
        'Full lossless D1 tracklist & liner notes'
      ],
      priceFormatted: '$18',
      priceCents: 1800,
      editionLimit: 500,
      unitsManufactured: 500,
      unitsRedeemed: 312,
      imageUrl: '/images/d1-cover.jpg',
      available: true
    }
  ]
};

// Ordered newest first: Project '25 (2026) leads, D1 (2024) follows
export const RELEASES: Release[] = [PROJECT_25_RELEASE, D1_RELEASE];

export const FEATURED_RELEASE: Release = PROJECT_25_RELEASE;

export const UPCOMING_RELEASES: TeaserRelease[] = [
  {
    id: 'rel_recipe_nostalgia',
    slug: 'recipe-for-nostalgia',
    title: 'Recipe for Nostalgia',
    statusLabel: 'In Production · Next World',
    description:
      'A new chapter currently in the studio. Warmth, memory, and what stays behind after the moment passes.',
    yearLabel: 'Coming Next',
    accentColor: '#d4a373',
  }
];
