'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Disc, Music, ShieldCheck } from 'lucide-react';
import { AtlasLogo } from './AtlasLogo';
import { ARTIST_DATA } from '@/lib/constants';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#050506] border-t border-[#1a1714] text-[#8e877a] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row: Socials & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#181512]">
          
          {/* Social / Streaming Platforms */}
          <div className="lg:col-span-6 space-y-4">
            <AtlasLogo size="sm" />
            <p className="text-xs text-[#736c61] font-light max-w-sm">
              Direct-to-fan independent music distribution. Restoring ownership, tactile ritual,
              and intimacy to the listening experience.
            </p>
            
            {/* Platform Icons (matching reference icon row) */}
            <div className="flex items-center gap-4 pt-2 text-[#9c9588]">
              {/* Spotify */}
              <a
                href={ARTIST_DATA.socials.spotify}
                target="_blank"
                rel="noreferrer"
                title="Spotify"
                className="p-2 rounded-full hover:bg-white/5 hover:text-[#c8a97e] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.524 4.477 10 10 10s10-4.476 10-10c0-5.523-4.477-10-10-10zm4.587 14.428c-.18.295-.562.387-.857.207-2.35-1.435-5.308-1.76-8.793-.963-.335.077-.67-.133-.746-.468-.077-.334.132-.67.467-.746 3.808-.87 7.076-.503 9.722 1.113.295.18.387.562.207.857zm1.225-2.723c-.226.368-.71.482-1.078.256-2.69-1.653-6.79-2.134-9.97-1.168-.413.126-.85-.107-.976-.52-.126-.413.107-.85.52-.976 3.633-1.102 8.147-.568 11.248 1.33.368.226.482.71.256 1.078zm.106-2.833C14.692 8.95 9.375 8.775 6.297 9.71c-.495.15-1.02-.13-1.17-.625-.15-.494.13-1.02.625-1.17 3.535-1.073 9.404-.87 13.118 1.335.445.264.59.843.326 1.288-.264.444-.843.59-1.288.326z"/>
                </svg>
              </a>

              {/* Apple Music */}
              <a
                href={ARTIST_DATA.socials.appleMusic}
                target="_blank"
                rel="noreferrer"
                title="Apple Music"
                className="p-2 rounded-full hover:bg-white/5 hover:text-[#c8a97e] transition-colors"
              >
                <Music className="w-4 h-4" />
              </a>

              {/* Instagram */}
              <a
                href={ARTIST_DATA.socials.instagram}
                target="_blank"
                rel="noreferrer"
                title="Instagram"
                className="p-2 rounded-full hover:bg-white/5 hover:text-[#c8a97e] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href={ARTIST_DATA.socials.x}
                target="_blank"
                rel="noreferrer"
                title="X"
                className="p-2 rounded-full hover:bg-white/5 hover:text-[#c8a97e] transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={ARTIST_DATA.socials.youtube}
                target="_blank"
                rel="noreferrer"
                title="YouTube"
                className="p-2 rounded-full hover:bg-white/5 hover:text-[#c8a97e] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Newsletter Box (Matching reference 'Join the Journey') */}
          <div className="lg:col-span-6 flex flex-col sm:items-end space-y-3">
            <div className="text-left sm:text-right">
              <h4 className="text-sm font-serif text-[#f5f0e8] tracking-wide">
                Join the Journey
              </h4>
              <p className="text-xs text-[#736c61]">
                Get updates, secret releases, and physical drop notices.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="relative w-full max-w-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-2.5 pr-12 text-xs font-mono bg-[#0e0e10] border border-[#26221c] rounded-full text-[#f5f0e8] placeholder-[#575249] focus:outline-none focus:border-[#c8a97e] transition-colors"
              />
              <button
                type="submit"
                aria-label="Submit email"
                className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#1c1916] hover:bg-[#c8a97e] hover:text-[#0a0a0a] text-[#c8a97e] flex items-center justify-center transition-colors cursor-pointer"
              >
                {submitted ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </form>

            {submitted && (
              <span className="text-[11px] font-mono text-[#c8a97e]">
                Welcome to the inner circle.
              </span>
            )}
          </div>

        </div>

        {/* Bottom Legal / Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#615b51] gap-4">
          <p>© 2025 THE ATLAS. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/redeem" className="hover:text-[#c8a97e] transition-colors">
              Card Redemption
            </Link>
            <Link href="/booking" className="hover:text-[#c8a97e] transition-colors">
              Booking & Inquiries
            </Link>
            <Link href="/admin" className="hover:text-[#c8a97e] transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
