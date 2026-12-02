'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, QrCode, HardDrive } from 'lucide-react';
import { PROJECT_25_RELEASE, D1_RELEASE } from '@/lib/constants';

export function PhysicalProductsSection() {
  const cardEdition = PROJECT_25_RELEASE.editions.find((e) => e.productType === 'album_card');
  const relicEdition = PROJECT_25_RELEASE.editions.find((e) => e.productType === 'the_relic');

  return (
    <section id="the-relic" className="py-24 bg-[#070709] border-t border-[#18181d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Clean Header */}
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.28em] text-[#71717a]">
            Physical Gateways
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-[#fafafa] tracking-tight">
            Own the Edition. Unlock the Vault.
          </h2>
          <p className="text-[#8a8a93] font-light leading-relaxed">
            Every physical Album Card and USB-C Relic carries a unique QR code and concealed activation key. Scan and enter it once to unlock full lossless tracks, lyrics, and private liner archives.
          </p>
        </div>

        {/* Two Clean Side-by-Side Collectibles Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 1. Album Cards */}
          <div className="rounded-3xl bg-[#0d0d10] border border-[#222228] p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#27272d] bg-black">
                <div className="grid grid-cols-2 h-full">
                  <img
                    src={PROJECT_25_RELEASE.coverImageUrl}
                    alt="Project '25 Album Card"
                    className="w-full h-full object-cover"
                  />
                  <img
                    src={D1_RELEASE.coverImageUrl}
                    alt="D1 Cobalt Album Card"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/15">
                  <QrCode className="w-3.5 h-3.5 text-white" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white">
                    Serialized QR Card
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#a1a1aa]">
                  Edition 01 · Project &apos;25 &amp; D1
                </span>
                <h3 className="text-2xl sm:text-3xl font-display text-[#fafafa]">
                  The Album Card
                </h3>
                <p className="text-sm text-[#8a8a93] font-light leading-relaxed">
                  Heavyweight collectible print card with your unique serial badge and concealed scratch activation key. Available for both monochrome Project &apos;25 and cobalt D1.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1c1c22] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#71717a]">
                {cardEdition?.priceFormatted} · Numbered Editions
              </span>

              <Link
                href="/redeem"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-white hover:text-[#d4d4d8] transition-colors group"
              >
                <span>Redeem Card</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* 2. THE RELIC */}
          <div className="rounded-3xl bg-[#0d0d10] border border-[#222228] p-7 sm:p-9 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#27272d] bg-[#050505]">
                <img
                  src={PROJECT_25_RELEASE.coverImageUrl}
                  alt="THE RELIC Edition"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/15">
                  <HardDrive className="w-3.5 h-3.5 text-white" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white">
                    64GB USB-C + Portal Key
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#a1a1aa]">
                  Flagship Collectible
                </span>
                <h3 className="text-2xl sm:text-3xl font-display text-[#fafafa]">
                  THE RELIC
                </h3>
                <p className="text-sm text-[#8a8a93] font-light leading-relaxed">
                  Custom USB-C object loaded directly with 24-bit studio masters, instrumentals, stems, and a permanent portal unlock code.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1c1c22] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#71717a]">
                {relicEdition?.priceFormatted} · Limited {relicEdition?.editionLimit} Pieces
              </span>

              <Link
                href="/releases/project-25"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase text-white hover:text-[#d4d4d8] transition-colors group"
              >
                <span>Explore Edition</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
