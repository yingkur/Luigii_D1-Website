'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { ARTIST_DATA } from '@/lib/constants';

export function ArtistSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="about" className="py-24 bg-[#070708] border-t border-[#181614] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Intimate Artist Statement */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Philosophy & Origin
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif text-[#f5f0e8] leading-tight">
              About the Artist
            </h2>

            <div className="space-y-4 text-lg text-[#d8d2c6] font-light leading-relaxed">
              <p className="font-serif italic text-xl text-[#dfc299]">
                "{ARTIST_DATA.bio}"
              </p>
              <p className="text-base text-[#9c9589]">
                Operating at the boundary of acoustic introspection and cinematic electronic
                grandeur, THE ATLAS invites listeners into deliberate, tactile musical experiences
                free from commercial distractions.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-6">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 text-sm font-mono tracking-[0.2em] uppercase text-[#c8a97e] hover:text-[#dfc299] transition-colors group cursor-pointer"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </button>

              <Link
                href="/booking"
                className="text-xs font-mono uppercase tracking-wider text-[#7e776a] hover:text-[#f5f0e8] transition-colors"
              >
                Inquiries & Press →
              </Link>
            </div>
          </div>

          {/* Right: Acoustic Guitarist Portrait (Matching reference) */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/3] rounded-2xl overflow-hidden border border-[#2b251e] bg-[#101012] shadow-2xl group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '33% 86%',
                  backgroundSize: '360%',
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-transparent opacity-50" />
            </div>
          </div>

        </div>
      </div>

      {/* Expanded Biography Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-[#0e0e10] border border-[#2c261e] rounded-3xl p-8 sm:p-10 text-[#d8d2c6] space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-6 right-6 p-2 text-[#8a8375] hover:text-[#f5f0e8] transition-colors rounded-full hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e]">
                Biography
              </span>
              <h3 className="text-3xl font-serif text-[#f5f0e8]">{ARTIST_DATA.name}</h3>
            </div>

            <div className="space-y-4 text-base font-light leading-relaxed text-[#bbb3a4]">
              {ARTIST_DATA.extendedBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#221d18] flex items-center justify-between">
              <span className="text-xs font-mono text-[#7e776a]">Direct-to-Fan Initiative</span>
              <button
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 text-xs font-mono uppercase tracking-wider bg-[#c8a97e] text-[#0a0a0a] rounded-full font-medium hover:bg-[#dfc299]"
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
