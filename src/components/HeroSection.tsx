'use client';

import React from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-[#070707]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#c8a97e]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-20 left-10 w-[400px] h-[400px] bg-[#9e6d38]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-serif leading-[1.05] tracking-tight text-[#f5f0e8]">
                Music <br />
                <span className="italic font-normal text-[#dfc299]">beyond</span> <br />
                the stream.
              </h1>

              <div className="pt-2 space-y-2">
                <p className="text-sm sm:text-base font-mono uppercase tracking-[0.25em] text-[#c8a97e]">
                  Discover. Collect. Experience.
                </p>
                <p className="text-base sm:text-lg text-[#a39e93] max-w-xl font-light leading-relaxed">
                  A new way to experience music — where physical and digital come together.
                  Collectible artifacts that unlock direct, uncompressed digital album worlds.
                </p>
              </div>
            </div>

            {/* CTA Button from reference */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/releases/the-threshold"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] transition-all duration-300 shadow-[0_0_25px_rgba(200,169,126,0.35)] hover:shadow-[0_0_35px_rgba(200,169,126,0.5)] transform hover:-translate-y-0.5"
              >
                <span>Explore the Latest Release</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </Link>

              <Link
                href="/redeem"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium tracking-[0.12em] uppercase text-[#d8d2c6] hover:text-[#f5f0e8] bg-[#141414] border border-[#2b2620] hover:border-[#c8a97e]/60 transition-all duration-300"
              >
                <span>Have a Card? Redeem</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#c8a97e]"></span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Artwork / Artist Silhouette with Celestial Ring */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-3xl overflow-hidden border border-[#26221c] bg-gradient-to-b from-[#141416] via-[#0d0d0f] to-[#070708] shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
              
              {/* Reference artwork crop or styled composition */}
              <div
                className="absolute inset-0 bg-cover bg-no-repeat transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '14% 18%',
                  backgroundSize: '240%',
                }}
              />

              {/* Atmospheric overlay gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/60 via-transparent to-[#070707]/40" />

              {/* Glowing ring aura */}
              <div className="absolute top-[28%] right-[18%] w-36 h-36 rounded-full border border-[#c8a97e]/40 shadow-[0_0_30px_rgba(200,169,126,0.5)] pointer-events-none animate-pulse" />

              {/* Floating metadata badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-md border border-[#2b2620] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#c8a97e]">
                    Current Release
                  </span>
                  <p className="text-sm font-serif text-[#f5f0e8] font-medium">The Threshold</p>
                </div>
                <Link
                  href="/releases/the-threshold"
                  className="px-3 py-1.5 text-xs font-mono tracking-wider uppercase text-[#f5f0e8] bg-[#1a1815] hover:bg-[#c8a97e] hover:text-[#0a0a0a] rounded-lg transition-colors border border-[#3d362e]"
                >
                  Listen
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
