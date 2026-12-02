'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Disc3, Clock, Lock } from 'lucide-react';
import { PROJECT_25_RELEASE, D1_RELEASE, UPCOMING_RELEASES } from '@/lib/constants';

export function FeaturedReleaseSection() {
  const teaser = UPCOMING_RELEASES[0];

  return (
    <section id="worlds" className="py-24 bg-[#08080a] border-t border-[#18181d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.28em] text-[#71717a]">
              Discography Worlds
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-medium text-[#fafafa] tracking-tight">
              Choose a World
            </h2>
          </div>
          <p className="text-sm text-[#8a8a93] max-w-md font-light">
            Each project opens into its own palette, tracklist, liner notes, and collectible vault.
          </p>
        </div>

        {/* WORLD 01: PROJECT '25 (2026 · MONOCHROME) */}
        <div className="rounded-3xl bg-[#050505] border border-[#242428] p-7 sm:p-11 relative overflow-hidden shadow-2xl">
          {/* Diagonal subtle light beam mirroring the cover photo */}
          <div className="absolute -top-28 -right-28 w-[420px] h-[420px] bg-white/[0.04] rounded-full blur-[120px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-5">
              <Link
                href={`/releases/${PROJECT_25_RELEASE.slug}`}
                className="group block relative aspect-square max-w-[400px] mx-auto rounded-2xl overflow-hidden border border-[#2a2a2e] bg-black"
              >
                <img
                  src={PROJECT_25_RELEASE.coverImageUrl}
                  alt="Project '25 monochrome cover art"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase bg-white text-black font-medium">
                    Enter Monochrome World
                  </span>
                </div>
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.28em] text-[#a1a1aa]">
                  <span className="w-2 h-2 rounded-full bg-white" />
                  <span>World 01 · Latest Release · 2026</span>
                </div>

                <h3 className="text-4xl sm:text-5xl font-display uppercase tracking-[0.14em] text-white font-light">
                  PROJECT &apos;25
                </h3>

                <p className="text-lg text-[#d4d4d8] font-light">
                  {PROJECT_25_RELEASE.subtitle}
                </p>
              </div>

              <p className="text-[#9ca3af] font-light leading-relaxed max-w-2xl">
                {PROJECT_25_RELEASE.description}
              </p>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[#71717a]">
                <span className="flex items-center gap-1.5 text-[#e4e4e7]">
                  <Disc3 className="w-3.5 h-3.5" />
                  {PROJECT_25_RELEASE.trackCount} Tracks
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {PROJECT_25_RELEASE.totalDuration}
                </span>
                <span>·</span>
                <span>Monochrome Experience</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/releases/${PROJECT_25_RELEASE.slug}`}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-[0.18em] uppercase bg-white text-black hover:bg-[#e4e4e7] font-medium transition-colors"
                >
                  <span>Enter Project &apos;25</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/redeem/p25-card-0427"
                  className="text-xs font-mono uppercase tracking-[0.16em] text-[#a1a1aa] hover:text-white transition-colors"
                >
                  Unlock Physical Copy →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* WORLD 02: D1 (2024 · ELECTRIC COBALT BLUE) */}
        <div className="rounded-3xl bg-[#030817] border border-[#172554] p-7 sm:p-11 relative overflow-hidden shadow-[0_25px_70px_rgba(29,78,216,0.16)]">
          {/* Deep cobalt blue aura */}
          <div className="absolute -bottom-24 -left-24 w-[440px] h-[440px] bg-[#2563eb]/20 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-0 right-1/3 w-[320px] h-[320px] bg-[#1d4ed8]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.28em] text-[#60a5fa]">
                  <span className="w-2 h-2 rounded-full bg-[#3b82f6]" />
                  <span>World 02 · Debut Project · 2024</span>
                </div>

                <h3 className="text-4xl sm:text-5xl font-serif text-[#f0f6ff] tracking-tight">
                  {D1_RELEASE.title}
                </h3>

                <p className="text-lg text-[#93c5fd] font-light italic">
                  {D1_RELEASE.subtitle}
                </p>
              </div>

              <p className="text-[#bfdbfe]/80 font-light leading-relaxed max-w-2xl">
                {D1_RELEASE.description}
              </p>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-[#60a5fa]">
                <span className="flex items-center gap-1.5 text-[#dbeafe]">
                  <Disc3 className="w-3.5 h-3.5" />
                  {D1_RELEASE.trackCount} Tracks
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {D1_RELEASE.totalDuration}
                </span>
                <span>·</span>
                <span>Cobalt World</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href={`/releases/${D1_RELEASE.slug}`}
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-[0.18em] uppercase bg-[#3b82f6] text-[#030817] hover:bg-[#60a5fa] font-medium transition-colors"
                >
                  <span>Enter D1 World</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/redeem/d1-card-0108"
                  className="text-xs font-mono uppercase tracking-[0.16em] text-[#93c5fd] hover:text-white transition-colors"
                >
                  Unlock D1 Card →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <Link
                href={`/releases/${D1_RELEASE.slug}`}
                className="group block relative aspect-square max-w-[400px] mx-auto rounded-2xl overflow-hidden border border-[#1e3a8a] bg-[#050d26] shadow-[0_0_40px_rgba(37,99,235,0.2)]"
              >
                <img
                  src={D1_RELEASE.coverImageUrl}
                  alt="D1 blue portrait cover art"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#030817]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase bg-[#3b82f6] text-[#030817] font-medium">
                    Enter Blue World
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* FUTURE HORIZON: RECIPE FOR NOSTALGIA */}
        {teaser && (
          <div className="rounded-2xl bg-[#0d0c0e] border border-[#232023] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-[#d4a373]">
                <Lock className="w-3 h-3" />
                <span>{teaser.statusLabel}</span>
              </div>
              <h3 className="text-2xl font-serif text-[#f4f4f5] italic">
                {teaser.title}
              </h3>
              <p className="text-sm text-[#8a8a93] font-light max-w-xl">
                {teaser.description}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest text-[#d4a373] border border-[#d4a373]/30 bg-[#d4a373]/10 flex-shrink-0 self-start sm:self-center">
              {teaser.yearLabel}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
