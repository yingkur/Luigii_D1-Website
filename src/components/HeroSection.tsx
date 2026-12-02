'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, QrCode, Disc3 } from 'lucide-react';
import { PROJECT_25_RELEASE, D1_RELEASE } from '@/lib/constants';

export function HeroSection() {
  return (
    <section className="relative min-h-[86vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#08080a]">
      {/* Subtle dual-world ambient wash: monochrome left/top, cobalt right/bottom */}
      <div className="absolute -top-24 right-1/4 w-[420px] h-[420px] bg-white/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-[380px] h-[380px] bg-[#1d4ed8]/[0.14] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Clear, Concise Message */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.28em] text-[#a1a1aa]">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span>Luigii_D1 · Official Portal</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-medium leading-[1.05] tracking-tight text-[#fafafa]">
                Every album is <br />
                <span className="text-[#a1a1aa] font-normal">its own world.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#a1a1aa] max-w-xl font-light leading-relaxed">
                Explore the monochrome edge of <span className="text-white font-normal">Project &apos;25</span>,
                revisit the cobalt depths of <span className="text-[#93c5fd] font-normal">D1</span>, or
                unlock exclusive lossless tracks with your physical copy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={`/releases/${PROJECT_25_RELEASE.slug}`}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-[0.16em] text-[#050505] bg-white hover:bg-[#e4e4e7] font-medium transition-all duration-200"
              >
                <span>Enter Project &apos;25</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/redeem"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-mono uppercase tracking-[0.14em] text-[#e4e4e7] hover:text-white bg-[#121216] border border-[#27272c] hover:border-white/40 transition-all duration-200"
              >
                <QrCode className="w-4 h-4 text-[#a1a1aa]" />
                <span>Redeem Copy</span>
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-mono text-[#71717a]">
              <Link href="/#worlds" className="hover:text-white transition-colors flex items-center gap-1.5">
                <Disc3 className="w-3.5 h-3.5" />
                <span>2 Released Worlds</span>
              </Link>
              <span>·</span>
              <span>Coming Next: Recipe for Nostalgia</span>
            </div>
          </div>

          {/* Right: Clean Dual-Cover Portal Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            {/* Lead World: Project '25 (2026) Monochrome */}
            <Link
              href={`/releases/${PROJECT_25_RELEASE.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-[#27272a] bg-[#050505] aspect-[4/5] flex flex-col justify-end p-5 shadow-2xl transition-all duration-300 hover:border-white/50 hover:-translate-y-1"
            >
              <img
                src={PROJECT_25_RELEASE.coverImageUrl}
                alt="Project '25 album cover"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#d4d4d8]">
                  <span>Latest · 2026</span>
                  <span>Monochrome</span>
                </div>
                <h2 className="text-2xl font-display tracking-[0.14em] uppercase text-white">
                  Project &apos;25
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#a1a1aa] group-hover:text-white transition-colors">
                  <span>Step Inside</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Second World: D1 (2024) Cobalt Blue */}
            <Link
              href={`/releases/${D1_RELEASE.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-[#172554] bg-[#030817] aspect-[4/5] flex flex-col justify-end p-5 shadow-[0_20px_50px_rgba(29,78,216,0.18)] transition-all duration-300 hover:border-[#3b82f6] hover:-translate-y-1 sm:mt-6"
            >
              <img
                src={D1_RELEASE.coverImageUrl}
                alt="D1 album cover"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030817] via-[#030817]/30 to-transparent" />

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#93c5fd]">
                  <span>Debut · 2024</span>
                  <span>Cobalt World</span>
                </div>
                <h2 className="text-2xl font-serif text-[#f0f6ff]">
                  D1
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#93c5fd]/80 group-hover:text-[#bfdbfe] transition-colors">
                  <span>Enter Blue World</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
