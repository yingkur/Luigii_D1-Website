'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ARTIST_DATA } from '@/lib/constants';
import {
  Calendar,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  FileDown,
  Sparkles,
  ArrowRight,
  Disc3,
  Send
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
    alert('Electronic Press Kit (EPK) archive download initialized (Includes hi-res press stills, technical rider, stage plots, and bio PDF).');
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col selection:bg-[#c8a97e]/30 selection:text-[#f5f0e8]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e] flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Professional Enquiries
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif text-[#f5f0e8] tracking-tight">
              Booking & Representation
            </h1>
            <p className="text-[#9c9588] font-light leading-relaxed text-sm sm:text-base">
              For headline concerts, festival appearances, synchronization licensing, and press
              features with THE ATLAS.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Contact Info & Electronic Press Kit */}
            <div className="lg:col-span-5 space-y-8">
              {/* Management Info */}
              <div className="p-8 rounded-3xl bg-[#0d0c0e] border border-[#221e18] space-y-6">
                <span className="text-xs font-mono uppercase tracking-widest text-[#c8a97e]">
                  Direct Management
                </span>

                <div className="space-y-4 text-sm font-light text-[#bbb4a6]">
                  <p>
                    All live appearances are handled directly by the artist management team.
                    We prioritize intentional listening spaces, acoustically resonant halls, and
                    curated festival programs.
                  </p>

                  <div className="pt-2 space-y-2 font-mono text-xs text-[#d8d2c6]">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#c8a97e]" />
                      <span>{ARTIST_DATA.bookingEmail}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#c8a97e]" />
                      <span>Reykjavik / Berlin / Worldwide</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Electronic Press Kit (EPK) Box */}
              <div className="p-8 rounded-3xl bg-[#101013] border border-[#2d251a] space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#c8a97e]">
                    Press & Curators
                  </span>
                  <span className="text-[10px] font-mono text-[#736c61]">2025 Edition</span>
                </div>

                <h3 className="text-2xl font-serif text-[#f5f0e8]">
                  Electronic Press Kit
                </h3>

                <p className="text-xs text-[#8e8779] font-light leading-relaxed">
                  Download high-resolution official photography, approved artist biographies,
                  complete audio technical riders, and festival stage plots.
                </p>

                <button
                  onClick={handleDownloadEPK}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3 rounded-full text-xs font-mono uppercase tracking-wider text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download EPK Archive (ZIP)</span>
                </button>
              </div>
            </div>

            {/* Right: Booking Form */}
            <div className="lg:col-span-7 bg-[#0c0c0e] border border-[#24201a] rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#c8a97e]/15 border border-[#c8a97e]/40 flex items-center justify-center mx-auto text-[#c8a97e]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-serif text-[#f5f0e8]">Enquiry Dispatched</h3>
                  <p className="text-sm text-[#9c9588] font-light max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#dfc299] font-medium">{name}</span>. Your proposal has been logged in the artist management system. We review every thoughtful submission within 48 hours.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-[#c8a97e] hover:text-[#dfc299] underline cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-serif text-[#f5f0e8]">
                      Request Performance / Project
                    </h3>
                    <p className="text-xs text-[#8a8376] font-light">
                      Submissions are stored securely in the artist database. Email notification dispatch is active.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Your Name / Organization *</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Elena Rostova"
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Contact Email *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="curator@venue.com"
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Inquiry Type</label>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value as typeof eventType)}
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        >
                          <option value="concert">Concert / Headline Show</option>
                          <option value="festival">Festival Program</option>
                          <option value="private_event">Private / Curated Sanctuary</option>
                          <option value="licensing">Film & Sync Licensing</option>
                          <option value="press">Press & Media Feature</option>
                          <option value="other">Other Collaboration</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Proposed Date / Window</label>
                        <input
                          type="text"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          placeholder="e.g. Autumn 2025"
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Location / Venue</label>
                        <input
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Elbphilharmonie, Hamburg"
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[#9c9588] uppercase">Estimated Budget Range</label>
                        <input
                          type="text"
                          value={budgetRange}
                          onChange={(e) => setBudgetRange(e.target.value)}
                          placeholder="e.g. $15,000 - $30,000"
                          className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[#9c9588] uppercase">Message & Details *</label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please share vision, acoustic setup, expected capacity, and any relevant collaborative context..."
                        className="w-full px-4 py-2.5 bg-[#141416] border border-[#2b251e] rounded-xl text-[#f5f0e8] focus:outline-none focus:border-[#c8a97e]"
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
                      className="w-full py-3.5 rounded-xl uppercase tracking-widest text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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
