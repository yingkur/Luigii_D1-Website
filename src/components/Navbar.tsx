'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AtlasLogo } from './AtlasLogo';
import { ShoppingBag, Menu, X, KeyRound, ShieldCheck, Disc } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasEntitlement, setHasEntitlement] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check client entitlement status from cookie/storage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const claimed = localStorage.getItem('atlas_claimed_units');
      if (claimed && JSON.parse(claimed).length > 0) {
        setHasEntitlement(true);
      }
    }
  }, [pathname]);

  const navLinks = [
    { label: 'Music', href: '/releases/the-threshold' },
    { label: 'The Relic', href: '/#the-relic' },
    { label: 'About', href: '/#about' },
    { label: 'Booking', href: '/booking' },
    { label: 'Redeem', href: '/redeem' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#221f1c] py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <AtlasLogo size="md" />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`transition-colors duration-200 tracking-wide font-normal ${
                    isActive
                      ? 'text-[#f5f0e8] font-medium'
                      : 'text-[#9c9589] hover:text-[#f5f0e8]'
                  }`}
                >
                  {link.label}
                  {link.label === 'Redeem' && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-[10px] uppercase font-mono tracking-normal bg-[#c8a97e]/15 text-[#c8a97e] rounded border border-[#c8a97e]/30">
                      QR
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Admin shortcut */}
            <Link
              href="/admin"
              title="Admin Portal"
              className="text-[#7a7469] hover:text-[#c8a97e] p-2 transition-colors rounded-full hover:bg-white/5"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>

            {/* Shopping Bag / Editions */}
            <Link
              href="/#editions"
              title="Physical Collectibles"
              className="text-[#9c9589] hover:text-[#f5f0e8] p-2 transition-colors relative rounded-full hover:bg-white/5"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-[#c8a97e] rounded-full"></span>
            </Link>

            {/* Enter Album Button (Matching visual reference pill button) */}
            <Link
              href="/releases/the-threshold"
              className="group relative inline-flex items-center gap-2 px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium text-[#f5f0e8] bg-transparent border border-[#3d362e] rounded-full hover:border-[#c8a97e] hover:bg-[#c8a97e]/10 transition-all duration-300 shadow-[0_0_15px_rgba(200,169,126,0.08)] hover:shadow-[0_0_20px_rgba(200,169,126,0.25)]"
            >
              {hasEntitlement ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Unlocked Album</span>
                </>
              ) : (
                <>
                  <span>Enter Album</span>
                </>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              href="/redeem"
              className="p-1.5 text-xs font-mono uppercase bg-[#c8a97e]/10 text-[#c8a97e] rounded border border-[#c8a97e]/30 px-2.5 py-1"
            >
              Redeem
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#f5f0e8] hover:text-[#c8a97e] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c0d]/98 border-b border-[#26221c] px-6 pt-4 pb-8 space-y-4 shadow-2xl backdrop-blur-xl">
          <nav className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base text-[#d8d2c6] hover:text-[#c8a97e] py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.label}</span>
                {link.label === 'Redeem' && (
                  <span className="text-xs font-mono bg-[#c8a97e]/20 text-[#c8a97e] px-2 py-0.5 rounded">
                    Activation
                  </span>
                )}
              </Link>
            ))}

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm text-[#7e776a] hover:text-[#c8a97e] py-2 flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>
          </nav>

          <div className="pt-2">
            <Link
              href="/releases/the-threshold"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.2em] font-medium text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] rounded-full transition-colors"
            >
              <Disc className="w-4 h-4" />
              <span>Enter The Album</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
