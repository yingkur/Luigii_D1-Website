import { ArtistProfile, Release } from './types';

export const ARTIST_DATA: ArtistProfile = {
  name: 'THE ATLAS',
  tagline: 'Music beyond the stream.',
  bio: 'Music is how I find meaning in the chaos, how I connect, and how I believe again. This project is a journey — and you’re part of it.',
  extendedBio: [
    'Operating at the intersection of acoustic intimacy and cinematic electronic texture, THE ATLAS creates conceptual soundscapes that explore transformation, human vulnerability, and what lies on the other side of fear.',
    'Rejecting the disposable, algorithm-driven consumption of modern streaming, THE ATLAS crafts physical artifacts and digital sanctuaries designed to be collected, held, and experienced with intentional reverence.',
    'Every release represents a self-contained universe — accompanied by physical album cards, engraved artifacts, and exclusive digital archives preserved directly for the listener without intermediaries.'
  ],
  philosophy: 'Music should be something people can discover, experience, collect, own and share.',
  avatarUrl: '/images/artist-portrait.jpg',
  heroImageUrl: '/images/hero-artist.jpg',
  aboutImageUrl: '/images/about-artist.jpg',
  bookingEmail: 'management@theatlas-music.com',
  socials: {
    spotify: 'https://spotify.com',
    appleMusic: 'https://music.apple.com',
    instagram: 'https://instagram.com',
    x: 'https://x.com',
    bandcamp: 'https://bandcamp.com',
    youtube: 'https://youtube.com',
  },
};

export const FEATURED_RELEASE: Release = {
  id: 'rel_threshold_2025',
  slug: 'the-threshold',
  title: 'The Threshold',
  subtitle: 'A journey through sound and soul.',
  artistName: 'THE ATLAS',
  releaseYear: 2025,
  trackCount: 8,
  totalDuration: '43 min',
  description:
    'An exploration of what lies beyond — the threshold between who we are, and who we can become. Recorded between mountain retreats and midnight studio sessions, combining organic instrumentation with ethereal sound design.',
  personalNote:
    'This album is a reflection of transformation — of letting go, of finding light in the unknown, and of the courage it takes to keep going. Thank you for holding this work in your hands.',
  coverImageUrl: '/images/album-artwork.jpg',
  heroBannerUrl: '/images/album-banner.jpg',
  tracks: [
    {
      id: 'trk_01',
      trackNumber: 1,
      title: 'The Threshold',
      duration: '3:56',
      durationSeconds: 236,
      audioUrl: '/audio/demo-track-01.mp3',
      description: 'The overture to the journey. Analog synths collide with delicate fingerpicked acoustic guitar as twilight descends.',
      lyrics: [
        'Beneath the quiet ember of the dusk',
        'We stand before the line where daylight ends',
        'Nothing carried forward but the dust',
        'Of every bridge we had to learn to bend',
        '',
        'Cross the threshold, let the water rise',
        'There is daylight behind your eyes'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Composition & Vocals', name: 'Atlas' },
        { role: 'Production', name: 'Atlas & Marcus Vance' },
        { role: 'Acoustic Guitar', name: 'Julian Rios' },
        { role: 'Mastering', name: 'Sterling Sound' }
      ]
    },
    {
      id: 'trk_02',
      trackNumber: 2,
      title: 'Echoes',
      duration: '4:12',
      durationSeconds: 252,
      audioUrl: '/audio/demo-track-02.mp3',
      description: 'Layered vocal harmonies and resonant cello passages contemplating memory and the voices that linger in empty rooms.',
      lyrics: [
        'I still hear your footsteps in the hall',
        'Like reverberations off the stone',
        'Tell me when the night begins to fall',
        'Do you also feel so far from home?'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Vocals, Piano', name: 'Atlas' },
        { role: 'Cello', name: 'Elena Rostova' },
        { role: 'Mixing', name: 'David Thorne' }
      ]
    },
    {
      id: 'trk_03',
      trackNumber: 3,
      title: 'Luminous',
      duration: '3:48',
      durationSeconds: 228,
      audioUrl: '/audio/demo-track-03.mp3',
      description: 'A pulsating, warm electronic crescendo evoking sunrise emerging over cold jagged peaks.',
      lyrics: [
        'Every fracture opens up the light',
        'Golden threads where the clay was broken',
        'We were wandering throughout the night',
        'Till the ancient bell was woken'
      ],
      isPublicPreview: true,
      requiresEntitlement: false,
      credits: [
        { role: 'Modular Synthesis & Vocals', name: 'Atlas' },
        { role: 'Drums & Percussion', name: 'Koa Sterling' }
      ]
    },
    {
      id: 'trk_04',
      trackNumber: 4,
      title: 'The Ascent',
      duration: '5:20',
      durationSeconds: 320,
      description: 'An epic slow-burn progression. Driving rhythmic pulse building into an expansive orchestral and choral climax. Available exclusively to physical copy owners.',
      lyrics: [
        'Step by heavy step into the cloud',
        'Lungs burning with the rarefied air',
        'The voices down below were loud',
        'Up here only the silent prayer'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'All Instruments & Production', name: 'Atlas' },
        { role: 'Chamber Choir', name: 'Prague Session Ensemble' }
      ]
    },
    {
      id: 'trk_05',
      trackNumber: 5,
      title: 'Fragments',
      duration: '4:05',
      durationSeconds: 245,
      description: 'Delicate solo upright piano captured with close room microphones, capturing pedal noises and wooden resonance.',
      lyrics: [
        '[Instrumental with ethereal spoken word fragments]'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Upright Piano & Field Recordings', name: 'Atlas' }
      ]
    },
    {
      id: 'trk_06',
      trackNumber: 6,
      title: 'Solitude',
      duration: '3:32',
      durationSeconds: 212,
      description: 'Meditative ambient piece featuring tape loops and subtle bowed guitar textures.',
      lyrics: [
        'Peace is not the absence of the storm',
        'It is stillness in the center of the flame'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Tape Loops & Bowed Guitar', name: 'Atlas' }
      ]
    },
    {
      id: 'trk_07',
      trackNumber: 7,
      title: 'Horizon',
      duration: '4:45',
      durationSeconds: 285,
      description: 'Soaring melodic lines propelled by deep analog sub-bass and crisp organic percussion.',
      lyrics: [
        'Look out as far as the edge of the sea',
        'Beyond the rim of what we could foresee',
        'We are unbound, we are finally free'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals & Synthesizers', name: 'Atlas' },
        { role: 'Bass Guitar', name: 'Marcus Vance' }
      ]
    },
    {
      id: 'trk_08',
      trackNumber: 8,
      title: 'Return',
      duration: '5:18',
      durationSeconds: 318,
      description: 'The closing movement. Coming back down the mountain, carrying stillness into the world. Fades into natural birdsong.',
      lyrics: [
        'We return transformed, with open hands',
        'Carrying fire across the barren lands',
        'The circle completes, the circle begins'
      ],
      isPublicPreview: false,
      requiresEntitlement: true,
      credits: [
        { role: 'Vocals, Acoustic Guitar, Synthesis', name: 'Atlas' },
        { role: 'String Quartet', name: 'The Nordic Sessions' }
      ]
    }
  ],
  credits: [
    { role: 'Lead Artist & Composer', name: 'Atlas' },
    { role: 'Executive Producer', name: 'Marcus Vance' },
    { role: 'Recorded at', name: 'Sanctuary Studios, Reykjavik & Berlin' },
    { role: 'Mixing Engineer', name: 'David Thorne at Soundscape Audio' },
    { role: 'Mastering Engineer', name: 'Randy Merrill at Sterling Sound' },
    { role: 'Creative Direction & Photography', name: 'Sora Miller' },
    { role: 'Physical Artifact Engineering', name: 'Monolith Design Labs' }
  ],
  content: [
    {
      id: 'cnt_01',
      type: 'gallery',
      title: 'High-Resolution Visual Archive',
      content: 'Original studio photography, analog 35mm film captures during mountain recording sessions, and sacred geometry vector schematics.',
      caption: 'The Ridge at Dusk — 35mm Hasselblad capture',
      mediaUrl: '/images/gallery-01.jpg',
      requiresEntitlement: true
    },
    {
      id: 'cnt_02',
      type: 'note',
      title: 'Studio Journal: December 2024',
      content: 'On the third night of blizzards outside the studio, the power cut completely. We lit candles and spent 6 hours recording "The Ascent" on battery power with acoustic guitars and a battery-powered Nagra tape recorder. That raw take became the emotional backbone of the entire record.',
      date: 'December 18, 2024',
      requiresEntitlement: false
    },
    {
      id: 'cnt_03',
      type: 'video',
      title: 'Making of THE RELIC (Documentary Short)',
      content: 'Exclusive 12-minute studio vignette detailing the machining of the solid optical crystal cube, laser engraving, and custom USB-C firmware integration.',
      caption: 'Direct from Monolith Design Labs, Zurich',
      requiresEntitlement: true
    },
    {
      id: 'cnt_04',
      type: 'download',
      title: 'Master Audio (24-bit / 96kHz FLAC) & Digital Booklet',
      content: 'Uncompressed studio master recordings with full dynamic range, accompanied by the 36-page PDF digital art monograph with lyrics and liner essays.',
      caption: '1.2 GB FLAC Archive + PDF',
      requiresEntitlement: true
    }
  ],
  editions: [
    {
      id: 'ed_card',
      releaseId: 'rel_threshold_2025',
      name: 'The Album Card',
      productType: 'album_card',
      badge: 'Physical Gateway',
      description: 'A physical collectible. A digital gateway.',
      extendedDescription: 'Heavyweight matte black cardstock with debossed metallic gold foil typography, individual serialized number badge, companion mini optical disc artifact, and tamper-sealed activation credential on the reverse.',
      features: [
        'Serialized foil-stamped edition (#0001 - #1000)',
        'Debossed gold foil sacred geometry insignia',
        'Direct QR link to private album portal',
        'Tamper-evident scratch activation code',
        'Full digital album unlock with master audio'
      ],
      priceFormatted: '$18',
      priceCents: 1800,
      editionLimit: 1000,
      unitsManufactured: 1000,
      unitsRedeemed: 427,
      imageUrl: '/images/product-card.jpg',
      available: true
    },
    {
      id: 'ed_cd',
      releaseId: 'rel_threshold_2025',
      name: 'Deluxe CD Edition',
      productType: 'cd_edition',
      badge: 'Archival Disc',
      description: 'Audiophile CD with 32-page hardcover booklet and digital key.',
      extendedDescription: 'Custom linen-wrapped digipak containing Japanese-pressed high-resolution compact disc, full lyrics and studio photography monograph, and digital redemption card.',
      features: [
        'Custom cloth-bound digipak book',
        '32 pages of archival photography and lyrics',
        'High-density audiophile CD pressing',
        'Included Album Card with digital access code'
      ],
      priceFormatted: '$32',
      priceCents: 3200,
      editionLimit: 500,
      unitsManufactured: 500,
      unitsRedeemed: 184,
      imageUrl: '/images/product-cd.jpg',
      available: true
    },
    {
      id: 'ed_relic',
      releaseId: 'rel_threshold_2025',
      name: 'THE RELIC',
      productType: 'the_relic',
      badge: 'Flagship Collectible',
      description: 'More than a USB. A connection.',
      extendedDescription: 'A premium USB-C collectible crafted from precision-milled optical crystal and obsidian rock pedestal. Unlocks 24-bit / 96kHz lossless audio, stems, unreleased rehearsal takes, and ongoing future artist transmissions.',
      features: [
        'Precision-faceted optical crystal cube with 3D laser-engraved emblem',
        'Hand-finished volcanic obsidian stone display pedestal',
        'High-speed 64GB USB-C solid-state drive with cryptographic signature',
        'Preloaded with 24-bit/96kHz FLAC masters, stems & short film',
        'VIP perpetual pass to future digital expansions and tour ticket presales'
      ],
      priceFormatted: '$120',
      priceCents: 12000,
      editionLimit: 250,
      unitsManufactured: 250,
      unitsRedeemed: 108,
      imageUrl: '/images/product-relic.jpg',
      available: true
    }
  ]
};
