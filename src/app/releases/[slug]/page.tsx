'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Play,
  Pause,
  Lock,
  Unlock,
  Check,
  Share2,
  Copy,
  Sparkles,
  Download,
  Disc3,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  FileText,
  Music2,
  Image as ImageIcon
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AudioPlayer } from '@/components/AudioPlayer';
import { FEATURED_RELEASE } from '@/lib/constants';
import { Track } from '@/lib/types';

interface ReleasePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function ReleaseExperiencePage({ params }: ReleasePageProps) {
  const resolvedParams = use(params);
  const release = FEATURED_RELEASE;

  if (resolvedParams.slug !== release.slug) {
    // We currently support 'the-threshold' demo release
    notFound();
  }

  const [activeTab, setActiveTab] = useState<'tracks' | 'lyrics' | 'gallery' | 'notes' | 'credits'>('tracks');
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [hasEntitlement, setHasEntitlement] = useState(false);
  const [claimedSerial, setClaimedSerial] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Check if listener has claimed this album in current session
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('atlas_claimed_units');
      if (stored) {
        try {
          const list = JSON.parse(stored);
          const found = list.find((u: { releaseId: string; serialNumber: string }) => u.releaseId === release.id);
          if (found) {
            setHasEntitlement(true);
            setClaimedSerial(found.serialNumber);
          }
        } catch {
          // Ignore json parse error
        }
      }
    }
  }, [release.id]);

  const activeTrack: Track = release.tracks[currentTrackIndex] || release.tracks[0];

  const handleCopyShareLink = () => {
    if (typeof window !== 'undefined') {
      const shareUrl = `${window.location.origin}/releases/${release.slug}?ref=listener_share`;
      navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col pb-28">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Top Hero: Album Presentation matching UI reference */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
            
            {/* Square Album Cover (Left) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-square rounded-3xl overflow-hidden border border-[#2b251e] bg-[#121114] shadow-[0_25px_60px_rgba(0,0,0,0.85)] group">
                {/* Artwork crop matching the reference image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('/images/ui-reference.jpg')`,
                    backgroundPosition: '54% 20%',
                    backgroundSize: '320%',
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#070708]/80 via-transparent to-transparent" />

                {/* Status indicator on the artwork */}
                <div className="absolute top-4 left-4">
                  {hasEntitlement ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 backdrop-blur-md">
                      <Unlock className="w-3 h-3" />
                      Master Access Unlocked ({claimedSerial})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-[#0a0a0a]/80 text-[#c8a97e] border border-[#c8a97e]/30 backdrop-blur-md">
                      <Sparkles className="w-3 h-3" />
                      Public Preview Edition
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Album Metadata & Editorial (Right) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.35em] text-[#c8a97e]">
                  THE ALBUM
                </span>

                <h1 className="text-4xl sm:text-6xl font-serif text-[#f5f0e8] tracking-tight">
                  {release.title}
                </h1>

                <p className="text-xl sm:text-2xl text-[#dfc299] font-light italic">
                  {release.subtitle}
                </p>
              </div>

              <p className="text-[#a8a192] text-base sm:text-lg font-light leading-relaxed max-w-2xl">
                {release.description}
              </p>

              {/* Specs line matching reference: "2025 • 8 Tracks • 43 min" */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#8a8376] pt-1">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#c8a97e]" />
                  {release.releaseYear}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Disc3 className="w-3.5 h-3.5 text-[#c8a97e]" />
                  {release.trackCount} Tracks
                </span>
                <span>•</span>
                <span>{release.totalDuration}</span>
                <span>•</span>
                <span className="text-[#c8a97e]">24-bit / 96kHz Lossless Master</span>
              </div>

              {/* Entitlement Banner / Activation Action */}
              {!hasEntitlement && (
                <div className="p-4 rounded-2xl bg-[#121113] border border-[#2b241c] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#dfc299]">
                      Holding an Album Card or RELIC?
                    </p>
                    <p className="text-xs text-[#8e8779]">
                      Redeem your concealed activation code to unlock tracks 4–8 and studio archives.
                    </p>
                  </div>

                  <Link
                    href="/redeem"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors flex-shrink-0"
                  >
                    <span>Redeem Code</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

          </section>

          {/* Tab Navigation matching reference */}
          <section className="space-y-8 pt-4">
            <div className="flex items-center gap-8 border-b border-[#201d19] pb-4 overflow-x-auto text-sm font-mono tracking-[0.16em] uppercase">
              {(['tracks', 'lyrics', 'gallery', 'notes', 'credits'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2 transition-colors relative whitespace-nowrap cursor-pointer ${
                    activeTab === tab
                      ? 'text-[#f5f0e8] font-medium'
                      : 'text-[#7e7769] hover:text-[#d8d2c6]'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {activeTab === tab && (
                    <span className="absolute -bottom-4 left-0 right-0 h-0.5 bg-[#c8a97e]" />
                  )}
                </button>
              ))}
            </div>

            {/* TAB CONTENT */}

            {/* 1. TRACKS TAB */}
            {activeTab === 'tracks' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Track List (Left Column) */}
                <div className="lg:col-span-7 space-y-2">
                  {release.tracks.map((track, index) => {
                    const isCurrent = currentTrackIndex === index;
                    const isLocked = track.requiresEntitlement && !hasEntitlement;

                    return (
                      <div
                        key={track.id}
                        onClick={() => {
                          if (!isLocked) {
                            setCurrentTrackIndex(index);
                          }
                        }}
                        className={`group p-4 rounded-xl transition-all duration-200 border flex items-center justify-between gap-4 cursor-pointer ${
                          isCurrent
                            ? 'bg-[#151416] border-[#3d3429] shadow-lg'
                            : 'bg-[#0d0c0e]/60 hover:bg-[#121113] border-transparent hover:border-[#221e18]'
                        } ${isLocked ? 'opacity-70' : ''}`}
                      >
                        <div className="flex items-center gap-4">
                          {/* Track number or play icon */}
                          <div className="w-7 text-center font-mono text-sm text-[#7e776a]">
                            {isCurrent ? (
                              <div className="w-5 h-5 rounded-full bg-[#c8a97e] text-[#0a0a0a] flex items-center justify-center mx-auto">
                                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                              </div>
                            ) : (
                              <span>{track.trackNumber}</span>
                            )}
                          </div>

                          <div>
                            <div className="flex items-center gap-2">
                              <h3
                                className={`text-base font-serif ${
                                  isCurrent ? 'text-[#f5f0e8] font-medium' : 'text-[#d8d2c6]'
                                }`}
                              >
                                {track.title}
                              </h3>
                              {isLocked ? (
                                <Lock className="w-3.5 h-3.5 text-amber-500/80" />
                              ) : isCurrent ? (
                                <span className="flex items-center gap-0.5 ml-2">
                                  <span className="w-0.5 h-3 bg-[#c8a97e] animate-soundwave-1"></span>
                                  <span className="w-0.5 h-3 bg-[#c8a97e] animate-soundwave-2"></span>
                                  <span className="w-0.5 h-3 bg-[#c8a97e] animate-soundwave-3"></span>
                                </span>
                              ) : null}
                            </div>
                            <p className="text-xs text-[#7e7769] font-light truncate max-w-md">
                              {track.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono text-[#7e776a]">
                          <span>{track.duration}</span>
                          <button
                            title={isLocked ? 'Requires physical card entitlement' : 'Download track master'}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isLocked) {
                                alert('Please redeem your Album Card or RELIC to download studio masters.');
                              } else {
                                alert(`Downloading studio master FLAC for ${track.title}...`);
                              }
                            }}
                            className="p-1.5 hover:text-[#c8a97e] transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sidebar: Personal Note & Share (Right Column) */}
                <div className="lg:col-span-5 space-y-8">
                  {/* A Personal Note (Matching reference card) */}
                  <div className="p-8 rounded-3xl bg-[#0d0c0e] border border-[#26211a] space-y-6">
                    <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c8a97e]">
                      A Personal Note
                    </span>

                    <blockquote className="text-base text-[#d8d2c6] font-light leading-relaxed italic font-serif">
                      "{release.personalNote}"
                    </blockquote>

                    {/* Signature */}
                    <div className="pt-2 flex justify-end">
                      <span className="font-serif italic text-2xl text-[#dfc299] tracking-widest font-normal">
                        Atlas
                      </span>
                    </div>
                  </div>

                  {/* Share This Album Card */}
                  <div className="p-6 rounded-2xl bg-[#0a0a0b] border border-[#1f1b16] space-y-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#9c9588]">
                      Share this album
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCopyShareLink}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141416] hover:bg-[#1a191c] border border-[#28231d] text-xs font-mono text-[#d8d2c6] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Link Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#c8a97e]" />
                            <span>Copy Share Link</span>
                          </>
                        )}
                      </button>

                      {/* Social shortcuts */}
                      <a
                        href={`https://twitter.com/intent/tweet?text=Experiencing+The+Threshold+by+THE+ATLAS&url=${encodeURIComponent('https://theatlas-music.com/releases/the-threshold')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-[#141416] hover:bg-[#1a191c] border border-[#28231d] text-[#9c9588] hover:text-[#c8a97e] transition-colors"
                        title="Share on X"
                      >
                        <Share2 className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* 2. LYRICS TAB */}
            {activeTab === 'lyrics' && (
              <div className="max-w-2xl mx-auto py-8 space-y-8 bg-[#0d0c0e] rounded-3xl p-8 sm:p-12 border border-[#221e18]">
                <div className="space-y-1 border-b border-[#201c17] pb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#c8a97e]">
                    Track {activeTrack.trackNumber}
                  </span>
                  <h3 className="text-3xl font-serif text-[#f5f0e8]">{activeTrack.title}</h3>
                </div>

                <div className="space-y-4 text-base font-serif text-[#d8d2c6] leading-relaxed italic">
                  {activeTrack.lyrics.map((line, i) => (
                    <p key={i} className={line === '' ? 'h-4' : ''}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* 3. GALLERY TAB */}
            {activeTab === 'gallery' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {release.content
                    .filter((c) => c.type === 'gallery' || c.type === 'video')
                    .map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#0e0d10] rounded-2xl overflow-hidden border border-[#26211a] space-y-4 p-6"
                      >
                        <div
                          className="w-full aspect-video rounded-xl bg-cover bg-center border border-[#332a1f]"
                          style={{
                            backgroundImage: `url('/images/ui-reference.jpg')`,
                            backgroundPosition: '50% 50%',
                            backgroundSize: '280%',
                          }}
                        />
                        <div className="space-y-1">
                          <h4 className="text-lg font-serif text-[#f5f0e8]">{item.title}</h4>
                          <p className="text-xs text-[#9c9588] font-light">{item.content}</p>
                          {item.caption && (
                            <span className="text-[10px] font-mono text-[#c8a97e] block pt-1">
                              {item.caption}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 4. NOTES TAB */}
            {activeTab === 'notes' && (
              <div className="max-w-3xl mx-auto space-y-6">
                {release.content
                  .filter((c) => c.type === 'note' || c.type === 'download')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-8 rounded-3xl bg-[#0d0c0e] border border-[#241f19] space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-widest text-[#c8a97e]">
                          {item.date || 'Studio Monograph'}
                        </span>
                        {item.type === 'download' && (
                          <span className="text-[10px] font-mono uppercase bg-[#c8a97e]/10 text-[#c8a97e] px-2 py-0.5 rounded border border-[#c8a97e]/30">
                            Downloadable FLAC
                          </span>
                        )}
                      </div>

                      <h4 className="text-2xl font-serif text-[#f5f0e8]">{item.title}</h4>
                      <p className="text-sm font-light text-[#a8a192] leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  ))}
              </div>
            )}

            {/* 5. CREDITS TAB */}
            {activeTab === 'credits' && (
              <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-[#0d0c0e] border border-[#221d17] space-y-6">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c8a97e]">
                  Production & Archival Credits
                </span>

                <div className="divide-y divide-[#1e1b16]">
                  {release.credits.map((credit, i) => (
                    <div key={i} className="py-3 flex items-center justify-between text-sm">
                      <span className="font-mono text-[#787163] text-xs uppercase">
                        {credit.role}
                      </span>
                      <span className="font-serif text-[#d8d2c6]">{credit.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </section>

          {/* Bottom Section: Collect the Experience (Matching UI reference) */}
          <section className="bg-gradient-to-r from-[#111012] via-[#0e0d0f] to-[#0a0a0c] rounded-3xl p-8 sm:p-12 border border-[#2a2319] shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#c8a97e]">
                  Physical Gateways
                </span>

                <h3 className="text-3xl sm:text-4xl font-serif text-[#f5f0e8]">
                  Collect the Experience
                </h3>

                <p className="text-[#a8a192] font-light max-w-xl">
                  From digital access to physical collectibles, be part of something greater.
                  The Album Card and THE RELIC are available now in strictly limited editions.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/#the-relic"
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors"
                  >
                    <span>Explore The Relic</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/redeem"
                    className="px-6 py-3 rounded-full text-xs font-mono tracking-widest uppercase text-[#d8d2c6] hover:text-[#f5f0e8] bg-[#1a1815] border border-[#332b21] transition-colors"
                  >
                    Redeem Your Copy
                  </Link>
                </div>
              </div>

              {/* Crystal Relic Thumbnail */}
              <div className="lg:col-span-4 flex justify-center">
                <div
                  className="w-48 h-36 rounded-2xl border border-[#3d3324] bg-cover bg-center shadow-2xl"
                  style={{
                    backgroundImage: `url('/images/ui-reference.jpg')`,
                    backgroundPosition: '27% 65%',
                    backgroundSize: '360%',
                  }}
                />
              </div>

            </div>
          </section>

        </div>
      </main>

      {/* Working Fixed Audio Player (Milestone 3) */}
      <AudioPlayer
        tracks={release.tracks}
        currentTrackIndex={currentTrackIndex}
        onTrackChange={(idx) => setCurrentTrackIndex(idx)}
        hasEntitlement={hasEntitlement}
      />

      <Footer />
    </div>
  );
}
