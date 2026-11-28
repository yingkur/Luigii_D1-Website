'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Disc3, Clock, Sparkles } from 'lucide-react';
import { FEATURED_RELEASE } from '@/lib/constants';

export function FeaturedReleaseSection() {
  const release = FEATURED_RELEASE;

  return (
    <section id="music" className="py-24 bg-[#0a0a0a] border-t border-[#1c1916] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c8a97e]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Artwork Card (Left) */}
          <div className="lg:col-span-5 flex justify-center">
            <Link
              href={`/releases/${release.slug}`}
              className="group relative w-full max-w-[420px] aspect-square rounded-2xl overflow-hidden border border-[#2c261f] bg-[#121214] shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
            >
              {/* Artwork cropped from reference */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '54% 20%',
                  backgroundSize: '320%',
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-[#0a0a0a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase bg-[#c8a97e] text-[#0a0a0a] font-medium shadow-xl">
                  Enter Soundscape
                </span>
              </div>
            </Link>
          </div>

          {/* Details (Right) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                Featured Release
              </span>

              <h2 className="text-4xl sm:text-5xl font-serif text-[#f5f0e8] tracking-tight">
                {release.title}
              </h2>

              <p className="text-lg text-[#dfc299] font-light italic">
                {release.subtitle}
              </p>
            </div>

            <p className="text-[#9c9589] font-light leading-relaxed max-w-2xl">
              {release.description}
            </p>

            {/* Release specs */}
            <div className="flex flex-wrap items-center gap-6 py-2 text-xs font-mono text-[#8a8477]">
              <span className="flex items-center gap-2">
                <Disc3 className="w-4 h-4 text-[#c8a97e]" />
                {release.trackCount} Tracks
              </span>
              <span>•</span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c8a97e]" />
                {release.totalDuration}
              </span>
              <span>•</span>
              <span>Year {release.releaseYear}</span>
            </div>

            {/* CTA Link matching reference */}
            <div className="pt-2">
              <Link
                href={`/releases/${release.slug}`}
                className="inline-flex items-center gap-3 text-sm font-mono tracking-[0.2em] uppercase text-[#c8a97e] hover:text-[#dfc299] transition-colors group"
              >
                <span>Explore the Album</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
