'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ARTIST_DATA } from '@/lib/constants';
import {
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  FileDown,
  Send,
} from 'lucide-react';

export default function BookingPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState<'concert' | 'festival' | 'private_event' | 'licensing' | 'press' | 'other'>('concert');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [epkNotice, setEpkNotice] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          eventType,
          date,
          location,
          budgetRange,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || 'Failed to submit enquiry');
        setLoading(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Connection error. Please try again or email management directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadEPK = () => {
    setEpkNotice(true);
    setTimeout(() => setEpkNotice(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col selection:bg-white/20 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#a1a1aa] flex items-center justify-center gap-2">
              <Mail className="w-4 h-4 text-white" />
              Professional Enquiries
            </span>
            <h1 className="text-4xl sm:text-6xl font-display font-medium text-white tracking-tight">
              Booking &amp; Representation
            </h1>
            <p className="text-[#8a8a93] font-light leading-relaxed text-sm sm:text-base">
              For live performances, festivals, synchronization licensing, and press features with Luigii_D1.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 rounded-3xl bg-[#0d0d10] border border-[#222229] space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#a1a1aa]">
                  Direct Management
                </span>

                <div className="space-y-4 text-sm font-light text-[#b4b4bb]">
                  <p>
                    All live sets and artistic collaborations are handled directly by Luigii_D1 management.
                  </p>

                  <div className="pt-2 space-y-2 font-mono text-xs text-[#e4e4e7]">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-white" />
                      <span>{ARTIST_DATA.bookingEmail}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-white" />
                      <span>Available Worldwide</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-[#0d0d10] border border-[#222229] space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa]">
                    Press &amp; Curators
                  </span>
                  <span className="text-[10px] font-mono text-[#71717a]">2026 Press Kit</span>
                </div>

                <h3 className="text-2xl font-display text-white">
                  Electronic Press Kit
                </h3>

                <p className="text-xs text-[#8a8a93] font-light leading-relaxed">
                  High-resolution monochrome &amp; cobalt imagery, approved biography, technical rider, and stage specifications.
                </p>

                <button
                  onClick={handleDownloadEPK}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 rounded-full text-xs font-mono uppercase tracking-wider text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Request EPK Package</span>
                </button>

                {epkNotice && (
                  <p className="text-[11px] font-mono text-[#d4d4d8] pt-1">
                    Press kit prepared — reach out via {ARTIST_DATA.bookingEmail} for direct high-res assets.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0d0d10] border border-[#24242b] rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-white/10 border border-white/25 flex items-center justify-center mx-auto text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-display text-white">Enquiry Dispatched</h3>
                  <p className="text-sm text-[#9ca3af] font-light max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-medium">{name}</span>. Your proposal has been logged with Luigii_D1 management.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-white hover:text-[#d4d4d8] underline cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-display text-white">
                      Request Performance / Project
                    </h3>
                    <p className="text-xs text-[#8a8a93] font-light">
                      All inquiries are recorded directly in the Luigii_D1 management dashboard.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Your Name / Organization *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Curated Live Series"
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Contact Email *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="curator@venue.com"
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Inquiry Type</label>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value as typeof eventType)}
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        >
                          <option value="concert">Concert / Headline Show</option>
                          <option value="festival">Festival Program</option>
                          <option value="private_event">Private Showcase</option>
                          <option value="licensing">Film &amp; Sync Licensing</option>
                          <option value="press">Press &amp; Media Feature</option>
                          <option value="other">Other Collaboration</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Proposed Date / Window</label>
                        <input
                          type="text"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          placeholder="e.g. Autumn 2026"
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Location / Venue</label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. London / Lagos"
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#a1a1aa] uppercase">Estimated Budget Range</label>
                        <input
                          type="text"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          placeholder="e.g. $5,000 - $15,000"
                          className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[#a1a1aa] uppercase">Message &amp; Details *</label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share event vision, set format, and relevant context..."
                        className="w-full px-4 py-2.5 bg-[#141418] border border-[#27272e] rounded-xl text-white focus:outline-none focus:border-white/60"
                      />
                    </div>

                    {error && (
                      <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-xl uppercase tracking-widest text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <span>Transmitting...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Transmit Booking Request</span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
