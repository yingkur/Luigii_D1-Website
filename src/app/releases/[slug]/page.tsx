'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Play,
  Lock,
  Unlock,
  Check,
  Share2,
  Copy,
  Download,
  Disc3,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AudioPlayer } from '@/components/AudioPlayer';
import { RELEASES } from '@/lib/constants';
import { Track } from '@/lib/types';

interface ReleasePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ReleaseExperiencePage({ params }: ReleasePageProps) {
  const resolvedParams = use(params);
  const release = RELEASES.find((r) => r.slug === resolvedParams.slug);

  if (!release) {
    notFound();
  }

  const theme = release.theme;
  const isGeometric = theme.headingStyle === 'geometric';
  const headingFontClass = isGeometric ? 'font-display uppercase tracking-[0.12em]' : 'font-serif tracking-tight';

  const [activeTab, setActiveTab] = useState<'tracks' | 'lyrics' | 'gallery' | 'notes' | 'credits'>('tracks');
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [hasEntitlement, setHasEntitlement] = useState(false);
  const [claimedSerial, setClaimedSerial] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('atlas_claimed_units');
      if (stored) {
        try {
          const list = JSON.parse(stored);
          const found = list.find(
            (u: { releaseId?: string; releaseSlug?: string; serialNumber: string }) =>
              u.releaseId === release.id || u.releaseSlug === release.slug
          );
          if (found) {
            setHasEntitlement(true);
            setClaimedSerial(found.serialNumber);
          }
        } catch {
          // ignore json parse errors
        }
      }
    }
  }, [release.id, release.slug]);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(null), 4000);
  };

  const activeTrack: Track = release.tracks[currentTrackIndex] || release.tracks[0];
  const primaryEdition = release.editions[0];
  const otherWorld = RELEASES.find((r) => r.slug !== release.slug);

  const handleCopyShareLink = () => {
    if (typeof window !== 'undefined') {
      const shareUrl = `${window.location.origin}/releases/${release.slug}?ref=listener_share`;
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col pb-28 relative overflow-hidden transition-colors duration-500"
      style={{
        backgroundColor: theme.bg,
        color: theme.textPrimary,
      }}
    >
      {/* Atmospheric World Wash */}
      <div
        className="fixed -top-32 right-0 w-[560px] h-[560px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: theme.glowRgba }}
      />
      <div
        className="fixed bottom-0 -left-24 w-[480px] h-[480px] rounded-full blur-[160px] pointer-events-none"
        style={{ backgroundColor: theme.secondaryGlowRgba }}
      />

      <Navbar theme={theme} />

      <main className="flex-1 pt-24 sm:pt-28 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* World Navigation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <Link
              href="/#worlds"
              className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
              style={{ color: theme.textMuted }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Worlds</span>
            </Link>

            {otherWorld && (
              <Link
                href={`/releases/${otherWorld.slug}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-colors"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  color: theme.textSecondary,
                }}
              >
                <span>Switch to {otherWorld.title} ({otherWorld.releaseYear})</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>

          {/* Inline Notification Toast */}
          {statusNotice && (
            <div
              className="p-3.5 rounded-xl border flex items-center gap-3 text-xs font-mono"
              style={{
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.borderStrong,
                color: theme.textPrimary,
              }}
            >
              <Info className="w-4 h-4 flex-shrink-0" style={{ color: theme.accent }} />
              <span>{statusNotice}</span>
            </div>
          )}

          {/* Top Hero: Album Presentation */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Square Album Cover */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className="relative w-full max-w-[420px] aspect-square rounded-3xl overflow-hidden border shadow-[0_25px_70px_rgba(0,0,0,0.85)] group"
                style={{
                  borderColor: theme.borderStrong,
                  backgroundColor: theme.surface,
                }}
              >
                <img
                  src={release.coverImageUrl}
                  alt={`${release.title} cover art`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute top-4 left-4">
                  {hasEntitlement ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 backdrop-blur-md">
                      <Unlock className="w-3 h-3" />
                      Master Unlocked ({claimedSerial})
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border backdrop-blur-md"
                      style={{
                        backgroundColor: `${theme.bg}cc`,
                        color: theme.textPrimary,
                        borderColor: theme.borderStrong,
                      }}
                    >
                      <span>{theme.modeLabel}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Album Editorial Metadata */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span
                  className="text-xs font-mono uppercase tracking-[0.32em]"
                  style={{ color: theme.textMuted }}
                >
                  {release.artistName} · {theme.modeLabel}
                </span>

                <h1
                  className={`text-4xl sm:text-6xl ${headingFontClass}`}
                  style={{ color: theme.textPrimary }}
                >
                  {release.title}
                </h1>

                <p
                  className={`text-xl sm:text-2xl font-light ${isGeometric ? '' : 'italic'}`}
                  style={{ color: theme.textSecondary }}
                >
                  {release.subtitle}
                </p>
              </div>

              <p
                className="text-base sm:text-lg font-light leading-relaxed max-w-2xl"
                style={{ color: theme.textSecondary }}
              >
                {release.description}
              </p>

              <div
                className="flex flex-wrap items-center gap-4 text-xs font-mono pt-1"
                style={{ color: theme.textMuted }}
              >
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  {release.releaseYear}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1.5">
                  <Disc3 className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  {release.trackCount} Tracks
                </span>
                <span>·</span>
                <span>{release.totalDuration}</span>
                <span>·</span>
                <span style={{ color: theme.textPrimary }}>Direct Digital Vault</span>
              </div>

              {!hasEntitlement && (
                <div
                  className="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                  }}
                >
                  <div className="space-y-0.5">
                    <p
                      className="text-xs font-mono uppercase tracking-wider"
                      style={{ color: theme.textPrimary }}
                    >
                      Hold a physical copy of {release.title}?
                    </p>
                    <p className="text-xs" style={{ color: theme.textMuted }}>
                      Redeem your activation code to unlock tracks 4–{release.trackCount} and full archives.
                    </p>
                  </div>

                  <Link
                    href="/redeem"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase font-medium transition-opacity hover:opacity-90 flex-shrink-0"
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.accentText,
                    }}
                  >
                    <span>Redeem Code</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Tab Navigation */}
          <section className="space-y-8 pt-4">
            <div
              className="flex items-center gap-8 border-b pb-4 overflow-x-auto text-sm font-mono tracking-[0.16em] uppercase"
              style={{ borderColor: theme.border }}
            >
              {(['tracks', 'lyrics', 'gallery', 'notes', 'credits'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="pb-2 transition-colors relative whitespace-nowrap cursor-pointer"
                  style={{
                    color: activeTab === tab ? theme.textPrimary : theme.textMuted,
                    fontWeight: activeTab === tab ? 500 : 400,
                  }}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <span
                      className="absolute -bottom-4 left-0 right-0 h-0.5"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* 1. TRACKS */}
            {activeTab === 'tracks' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-2">
                  {release.tracks.map((track, index) => {
                    const isCurrent = currentTrackIndex === index;
                    const isLocked = track.requiresEntitlement && !hasEntitlement;

                    return (
                      <div
                        key={track.id}
                        onClick={() => {
                          if (isLocked) {
                            showNotice(`"${track.title}" requires a redeemed ${release.title} Album Card or Relic.`);
                            return;
                          }
                          setCurrentTrackIndex(index);
                        }}
                        className={`group p-4 rounded-xl transition-all duration-200 border flex items-center justify-between gap-4 cursor-pointer ${
                          isLocked ? 'opacity-70' : ''
                        }`}
                        style={{
                          backgroundColor: isCurrent ? theme.surfaceElevated : theme.surface,
                          borderColor: isCurrent ? theme.borderStrong : theme.border,
                        }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-7 text-center font-mono text-sm" style={{ color: theme.textMuted }}>
                            {isCurrent ? (
                              <div
                                className="w-5 h-5 rounded-full flex items-center justify-center mx-auto"
                                style={{ backgroundColor: theme.accent, color: theme.accentText }}
                              >
                                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                              </div>
                            ) : (
                              <span>{track.trackNumber}</span>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h3
                                className={`text-base ${
                                  isGeometric ? 'font-display' : 'font-serif'
                                }`}
                                style={{ color: theme.textPrimary }}
                              >
                                {track.title}
                              </h3>
                              {isLocked ? (
                                <Lock className="w-3.5 h-3.5" style={{ color: theme.textMuted }} />
                              ) : isCurrent ? (
                                <span className="flex items-center gap-0.5 ml-2">
                                  <span className="w-0.5 h-3 animate-soundwave-1" style={{ backgroundColor: theme.accent }} />
                                  <span className="w-0.5 h-3 animate-soundwave-2" style={{ backgroundColor: theme.accent }} />
                                  <span className="w-0.5 h-3 animate-soundwave-3" style={{ backgroundColor: theme.accent }} />
                                </span>
                              ) : null}
                            </div>
                            <p className="text-xs font-light truncate max-w-md" style={{ color: theme.textMuted }}>
                              {track.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono" style={{ color: theme.textMuted }}>
                          <span>{track.duration}</span>
                          <button
                            title={isLocked ? 'Requires physical edition unlock' : 'Download master'}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isLocked) {
                                showNotice(`Redeem a physical edition of ${release.title} to download "${track.title}".`);
                              } else {
                                showNotice(`Preparing 24-bit studio download for "${track.title}".`);
                              }
                            }}
                            className="p-1.5 transition-opacity hover:opacity-100 opacity-75 cursor-pointer"
                            style={{ color: theme.textPrimary }}
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sidebar: Personal Note & Share */}
                <div className="lg:col-span-5 space-y-6">
                  <div
                    className="p-8 rounded-3xl border space-y-6"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    }}
                  >
                    <span
                      className="text-xs font-mono uppercase tracking-[0.25em]"
                      style={{ color: theme.textMuted }}
                    >
                      A Personal Note
                    </span>

                    <blockquote
                      className={`text-base font-light leading-relaxed ${isGeometric ? '' : 'italic font-serif'}`}
                      style={{ color: theme.textPrimary }}
                    >
                      &ldquo;{release.personalNote}&rdquo;
                    </blockquote>

                    <div className="pt-2 flex justify-end">
                      <span
                        className="font-display text-lg tracking-[0.18em] uppercase"
                        style={{ color: theme.textSecondary }}
                      >
                        {release.artistName}
                      </span>
                    </div>
                  </div>

                  <div
                    className="p-6 rounded-2xl border space-y-4"
                    style={{
                      backgroundColor: theme.surface,
                      borderColor: theme.border,
                    }}
                  >
                    <span
                      className="text-xs font-mono uppercase tracking-wider"
                      style={{ color: theme.textMuted }}
                    >
                      Share {release.title}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCopyShareLink}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-xs font-mono transition-opacity hover:opacity-90 cursor-pointer"
                        style={{
                          backgroundColor: theme.surfaceElevated,
                          borderColor: theme.borderStrong,
                          color: theme.textPrimary,
                        }}
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Link Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                            <span>Copy World Link</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Inside ${release.title} by ${release.artistName}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl border transition-opacity hover:opacity-90"
                        style={{
                          backgroundColor: theme.surfaceElevated,
                          borderColor: theme.borderStrong,
                          color: theme.textPrimary,
                        }}
                        title="Share on X"
                      >
                        <Share2 className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. LYRICS */}
            {activeTab === 'lyrics' && (
              <div
                className="max-w-2xl mx-auto py-8 space-y-8 rounded-3xl p-8 sm:p-12 border"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                <div className="space-y-1 border-b pb-4" style={{ borderColor: theme.border }}>
                  <span className="text-xs font-mono uppercase tracking-widest" style={{ color: theme.textMuted }}>
                    Track {activeTrack.trackNumber}
                  </span>
                  <h3 className={`text-3xl ${headingFontClass}`} style={{ color: theme.textPrimary }}>
                    {activeTrack.title}
                  </h3>
                </div>

                <div
                  className="space-y-4 text-base font-light leading-relaxed"
                  style={{ color: theme.textSecondary }}
                >
                  {activeTrack.lyrics.map((line, i) => (
                    <p key={i} className={line === '' ? 'h-4' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 3. GALLERY */}
            {activeTab === 'gallery' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {release.content
                  .filter((c) => c.type === 'gallery' || c.type === 'video')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl overflow-hidden border space-y-4 p-6"
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                      }}
                    >
                      <div className="w-full aspect-video rounded-xl overflow-hidden border" style={{ borderColor: theme.borderStrong }}>
                        <img
                          src={item.mediaUrl || release.coverImageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-lg font-medium" style={{ color: theme.textPrimary }}>
                          {item.title}
                        </h4>
                        <p className="text-xs font-light" style={{ color: theme.textSecondary }}>
                          {item.content}
                        </p>
                        {item.caption && (
                          <span className="text-[10px] font-mono block pt-1" style={{ color: theme.textMuted }}>
                            {item.caption}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* 4. NOTES */}
            {activeTab === 'notes' && (
              <div className="max-w-3xl mx-auto space-y-6">
                {release.content
                  .filter((c) => c.type === 'note' || c.type === 'download')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-8 rounded-3xl border space-y-4"
                      style={{
                        backgroundColor: theme.surface,
                        borderColor: theme.border,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-widest" style={{ color: theme.textMuted }}>
                          {item.date || 'Studio Monograph'}
                        </span>
                        {item.type === 'download' && (
                          <span
                            className="text-[10px] font-mono uppercase px-2 py-0.5 rounded border"
                            style={{
                              color: theme.accent,
                              borderColor: `${theme.accent}40`,
                              backgroundColor: `${theme.accent}15`,
                            }}
                          >
                            Lossless Pack
                          </span>
                        )}
                      </div>

                      <h4 className="text-2xl font-medium" style={{ color: theme.textPrimary }}>
                        {item.title}
                      </h4>
                      <p className="text-sm font-light leading-relaxed" style={{ color: theme.textSecondary }}>
                        {item.content}
                      </p>
                    </div>
                  ))}
              </div>
            )}

            {/* 5. CREDITS */}
            {activeTab === 'credits' && (
              <div
                className="max-w-2xl mx-auto p-8 rounded-3xl border space-y-6"
                style={{
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                }}
              >
                <span className="text-xs font-mono uppercase tracking-[0.25em]" style={{ color: theme.textMuted }}>
                  Production &amp; Archival Credits
                </span>

                <div className="divide-y" style={{ borderColor: theme.border }}>
                  {release.credits.map((credit, i) => (
                    <div
                      key={i}
                      className="py-3 flex items-center justify-between text-sm"
                      style={{ borderColor: theme.border }}
                    >
                      <span className="font-mono text-xs uppercase" style={{ color: theme.textMuted }}>
                        {credit.role}
                      </span>
                      <span style={{ color: theme.textPrimary }}>{credit.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Bottom Physical Collectibles Banner */}
          {primaryEdition && (
            <section
              className="rounded-3xl p-8 sm:p-12 border shadow-2xl relative overflow-hidden"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.border,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <span className="text-xs font-mono uppercase tracking-[0.25em]" style={{ color: theme.textMuted }}>
                    Physical Gateway
                  </span>

                  <h3 className={`text-3xl sm:text-4xl ${headingFontClass}`} style={{ color: theme.textPrimary }}>
                    Collect {release.title}
                  </h3>

                  <p className="font-light max-w-xl" style={{ color: theme.textSecondary }}>
                    {primaryEdition.extendedDescription}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      href="/redeem"
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: theme.accent,
                        color: theme.accentText,
                      }}
                    >
                      <span>Redeem Physical Copy</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/#the-relic"
                      className="px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase border transition-colors"
                      style={{
                        color: theme.textPrimary,
                        borderColor: theme.borderStrong,
                        backgroundColor: theme.surfaceElevated,
                      }}
                    >
                      All Physical Editions
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-4 flex justify-center">
                  <div
                    className="w-48 h-48 rounded-2xl overflow-hidden border shadow-2xl"
                    style={{ borderColor: theme.borderStrong }}
                  >
                    <img
                      src={release.coverImageUrl}
                      alt={primaryEdition.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <AudioPlayer
        release={release}
        currentTrackIndex={currentTrackIndex}
        onTrackChange={(idx) => setCurrentTrackIndex(idx)}
        hasEntitlement={hasEntitlement}
        onLockedAttempt={(trackTitle) =>
          showNotice(`"${trackTitle}" is exclusive to physical edition owners. Redeem your code at /redeem.`)
        }
      />

      <Footer theme={theme} />
    </div>
  );
}
