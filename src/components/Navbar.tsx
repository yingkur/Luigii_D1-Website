'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AtlasLogo } from './AtlasLogo';
import { Menu, X, ShieldCheck, Disc } from 'lucide-react';
import { ReleaseTheme } from '@/lib/types';

interface NavbarProps {
  theme?: ReleaseTheme;
}

export function Navbar({ theme }: NavbarProps) {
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

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const claimed = localStorage.getItem('atlas_claimed_units');
      if (claimed) {
        try {
          if (JSON.parse(claimed).length > 0) {
            setHasEntitlement(true);
          }
        } catch {
          // ignore malformed local storage
        }
      }
    }
  }, [pathname]);

  const navLinks = [
    { label: 'Worlds', href: '/#worlds' },
    { label: "Project '25", href: '/releases/project-25' },
    { label: 'D1', href: '/releases/d1' },
    { label: 'Booking', href: '/booking' },
    { label: 'Redeem', href: '/redeem' },
  ];

  const bgScrolled = theme ? theme.bg : '#08080a';
  const borderCol = theme ? theme.border : '#232329';
  const primaryText = theme ? theme.textPrimary : '#f4f4f5';
  const mutedText = theme ? theme.textMuted : '#8a8a93';
  const accentCol = theme ? theme.accent : '#fafafa';
  const accentText = theme ? theme.accentText : '#08080a';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'backdrop-blur-md border-b py-3.5 shadow-2xl' : 'bg-transparent py-5'
      }`}
      style={
        isScrolled
          ? { backgroundColor: `${bgScrolled}e6`, borderColor: borderCol }
          : undefined
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <AtlasLogo size="md" accentColor={accentCol} textColor={primaryText} />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-200 tracking-wide"
                  style={{
                    color: isActive ? primaryText : mutedText,
                    fontWeight: isActive ? 500 : 400,
                  }}
                >
                  {link.label}
                  {link.label === 'Redeem' && (
                    <span
                      className="ml-1.5 px-1.5 py-0.5 text-[10px] uppercase font-mono tracking-normal rounded border"
                      style={{
                        color: accentCol,
                        borderColor: `${accentCol}40`,
                        backgroundColor: `${accentCol}15`,
                      }}
                    >
                      QR
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/admin"
              title="Admin Portal"
              className="p-2 transition-colors rounded-full hover:bg-white/5"
              style={{ color: mutedText }}
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>

            <Link
              href="/releases/project-25"
              className="inline-flex items-center gap-2 px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium rounded-full border transition-all duration-300"
              style={{
                color: primaryText,
                borderColor: borderCol,
              }}
            >
              {hasEntitlement ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Unlocked Vault</span>
                </>
              ) : (
                <span>Latest: Project &apos;25</span>
              )}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              href="/redeem"
              className="text-xs font-mono uppercase rounded border px-2.5 py-1"
              style={{
                color: accentCol,
                borderColor: `${accentCol}45`,
                backgroundColor: `${accentCol}15`,
              }}
            >
              Redeem
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 transition-colors"
              style={{ color: primaryText }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-b px-6 pt-4 pb-8 space-y-4 shadow-2xl backdrop-blur-xl"
          style={{
            backgroundColor: `${bgScrolled}f8`,
            borderColor: borderCol,
          }}
        >
          <nav className="flex flex-col space-y-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base py-2 border-b border-white/5 flex items-center justify-between"
                style={{ color: primaryText }}
              >
                <span>{link.label}</span>
                {link.label === 'Redeem' && (
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded"
                    style={{ backgroundColor: `${accentCol}20`, color: accentCol }}
                  >
                    QR Key
                  </span>
                )}
              </Link>
            ))}

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm py-2 flex items-center gap-2"
              style={{ color: mutedText }}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>
          </nav>

          <div className="pt-2">
            <Link
              href="/releases/project-25"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 text-xs uppercase tracking-[0.2em] font-medium rounded-full transition-colors"
              style={{ backgroundColor: accentCol, color: accentText }}
            >
              <Disc className="w-4 h-4" />
              <span>Enter Project &apos;25</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
