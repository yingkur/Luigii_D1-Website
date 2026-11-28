'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, QrCode, Shield, Sparkles, Box, HardDrive } from 'lucide-react';
import { FEATURED_RELEASE } from '@/lib/constants';

export function PhysicalProductsSection() {
  const cardEdition = FEATURED_RELEASE.editions.find((e) => e.productType === 'album_card');
  const relicEdition = FEATURED_RELEASE.editions.find((e) => e.productType === 'the_relic');

  return (
    <section id="the-relic" className="py-24 bg-[#080809] border-t border-[#1a1714] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e]">
            Tangible Art
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#f5f0e8] tracking-tight">
            Physical Collectibles. Digital Sanctuaries.
          </h2>
          <p className="text-[#9c9589] font-light leading-relaxed">
            Every physical edition is individually numbered and accompanied by an encrypted gateway
            that grants permanent access to uncompressed studio masters and private archives.
          </p>
        </div>

        {/* 1. The Album Card Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#0d0d0f] rounded-3xl p-8 sm:p-12 border border-[#221e19]">
          
          {/* Card Mockup Visual */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-2xl overflow-hidden border border-[#332b21] bg-[#141416] shadow-2xl group">
              {/* Product render from reference */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '33% 44%',
                  backgroundSize: '360%',
                }}
              />

              {/* Overlay badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-md rounded-full border border-[#c8a97e]/30">
                <span className="w-2 h-2 rounded-full bg-[#c8a97e] animate-ping" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#dfc299]">
                  Serialized #0427
                </span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-md rounded-full border border-[#2b2620]">
                <QrCode className="w-3.5 h-3.5 text-[#c8a97e]" />
                <span className="text-[10px] font-mono tracking-wider text-[#d8d2c6]">
                  Instant QR Gateway
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c8a97e]">
                Edition 01
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif text-[#f5f0e8]">
                The Album Card
              </h3>
              <p className="text-lg text-[#dfc299] font-light italic">
                A physical collectible. A digital gateway.
              </p>
            </div>

            <p className="text-[#9c9589] font-light leading-relaxed">
              Printed on archival 400gsm soft-touch cotton stock with debossed hot-stamped gold foil.
              Flip the card to reveal your unique serialized QR code and concealed activation secret.
            </p>

            <ul className="space-y-2.5 text-sm text-[#bbb4a6]">
              {cardEdition?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <Link
                href="/redeem"
                className="inline-flex items-center gap-2 text-sm font-mono tracking-[0.2em] uppercase text-[#c8a97e] hover:text-[#dfc299] transition-colors group"
              >
                <span>Redeem Your Card</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </Link>

              <span className="text-xs font-mono text-[#736d62]">
                Price: {cardEdition?.priceFormatted} • Limited run of {cardEdition?.editionLimit}
              </span>
            </div>
          </div>

        </div>

        {/* 2. THE RELIC Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-gradient-to-br from-[#121113] via-[#0d0c0e] to-[#070708] rounded-3xl p-8 sm:p-12 border border-[#2d251a] shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
          
          {/* Details (Left on desktop) */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Flagship Artifact
              </span>
              <h3 className="text-4xl sm:text-5xl font-serif text-[#f5f0e8] tracking-tight">
                THE RELIC
              </h3>
              <p className="text-xl text-[#dfc299] font-light italic">
                More than a USB. A connection.
              </p>
            </div>

            <p className="text-[#9c9589] font-light leading-relaxed">
              A premium USB-C collectible that unlocks exclusive content and keeps the music close.
              Precision-cut optical crystal with internal laser-etched sigil, resting on a hand-carved
              volcanic obsidian stone display plinth.
            </p>

            <ul className="space-y-2.5 text-sm text-[#bbb4a6]">
              {relicEdition?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <Link
                href="/releases/the-threshold#relic-details"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-[0.16em] uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-all shadow-[0_0_20px_rgba(200,169,126,0.25)]"
              >
                <span>Discover The Relic</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <span className="text-xs font-mono text-[#736d62]">
                {relicEdition?.priceFormatted} • Strictly Limited to {relicEdition?.editionLimit} Pieces
              </span>
            </div>
          </div>

          {/* Relic Crystal Cube Mockup Visual */}
          <div className="lg:col-span-6 relative flex justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-2xl overflow-hidden border border-[#3d3224] bg-[#121214] shadow-[0_0_40px_rgba(200,169,126,0.15)] group">
              {/* Product render from reference */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '27% 65%',
                  backgroundSize: '360%',
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 p-3 bg-[#0a0a0a]/80 backdrop-blur-md rounded-xl border border-[#2b251e] flex items-center justify-between">
                <span className="text-xs font-mono text-[#f5f0e8] flex items-center gap-2">
                  <HardDrive className="w-3.5 h-3.5 text-[#c8a97e]" />
                  64GB Solid State Master
                </span>
                <span className="text-[10px] font-mono text-[#c8a97e] uppercase bg-[#c8a97e]/10 px-2 py-0.5 rounded border border-[#c8a97e]/30">
                  Ultra-Lossless
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
