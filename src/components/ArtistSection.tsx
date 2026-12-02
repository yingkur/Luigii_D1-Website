'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X } from 'lucide-react';
import { ARTIST_DATA } from '@/lib/constants';

export function ArtistSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="about" className="py-24 bg-[#08080a] border-t border-[#18181d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Clean Artist Note */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.28em] text-[#71717a]">
              About Luigii_D1
            </span>

            <h2 className="text-3xl sm:text-5xl font-display font-medium text-[#fafafa] leading-tight">
              Sound with its own room.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#b4b4bb] font-light leading-relaxed">
              <p className="italic text-[#e4e4e7]">
                &ldquo;{ARTIST_DATA.bio}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-[#8a8a93]">
                From the blue-drenched intimacy of <span className="text-[#93c5fd]">D1 (2024)</span> to the
                razor-sharp monochrome discipline of <span className="text-white">Project &apos;25 (2026)</span>,
                every release stands as an experience built directly for listeners who collect and stay with the art.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-white hover:text-[#d4d4d8] transition-colors group cursor-pointer"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/booking"
                className="text-xs font-mono uppercase tracking-wider text-[#8a8a93] hover:text-white transition-colors"
              >
                Booking &amp; Press →
              </Link>
            </div>
          </div>

          {/* Right: Clean Artist Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] aspect-square rounded-2xl overflow-hidden border border-[#24242a] bg-[#050505] shadow-2xl">
              <img
                src={ARTIST_DATA.avatarUrl}
                alt="Luigii_D1 portrait"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Biography Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#101014] border border-[#27272e] rounded-3xl p-8 sm:p-10 text-[#d4d4d8] space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-[#8a8a93] hover:text-white transition-colors rounded-full hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#71717a]">
                Artist Profile
              </span>
              <h3 className="text-3xl font-display text-white">{ARTIST_DATA.name}</h3>
            </div>

            <div className="space-y-4 text-base font-light leading-relaxed text-[#b4b4bb]">
              {ARTIST_DATA.extendedBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#222228] flex items-center justify-between">
              <span className="text-xs font-mono text-[#71717a]">Luigii_D1 · Direct-to-Fan</span>
              <button
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 text-xs font-mono uppercase tracking-wider bg-white text-black rounded-full font-medium hover:bg-[#e4e4e7]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
