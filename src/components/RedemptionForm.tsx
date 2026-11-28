'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  QrCode,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Disc3,
  Lock,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RedemptionFormProps {
  initialPublicId?: string;
}

export function RedemptionForm({ initialPublicId = '' }: RedemptionFormProps) {
  const router = useRouter();
  const [publicId, setPublicId] = useState(initialPublicId);
  const [activationCode, setActivationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    releaseSlug: string;
    releaseTitle: string;
    serialNumber: string;
    editionName: string;
  } | null>(null);

  // Auto-format activation code to ATLS-XXXX-XXXX as user types
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (val.startsWith('ATLS')) {
      val = val.slice(4);
    }
    let formatted = 'ATLS';
    if (val.length > 0) {
      formatted += `-${val.slice(0, 4)}`;
    }
    if (val.length > 4) {
      formatted += `-${val.slice(4, 8)}`;
    }
    setActivationCode(formatted);
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/redeem', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ publicId, activationCode }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || 'Redemption failed. Please verify your activation code.');
        setLoading(false);
        return;
      }

      // Success!
      setSuccessData({
        releaseSlug: data.releaseSlug,
        releaseTitle: data.releaseTitle,
        serialNumber: data.serialNumber,
        editionName: data.editionName,
      });

      // Save claim locally for optimistic client state
      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('atlas_claimed_units') || '[]');
        existing.push({
          publicId,
          serialNumber: data.serialNumber,
          releaseId: 'rel_threshold_2025',
          claimedAt: new Date().toISOString(),
        });
        localStorage.setItem('atlas_claimed_units', JSON.stringify(existing));
      }

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#c8a97e', '#dfc299', '#ffffff', '#e6c89a'],
        });
      } catch {
        // Confetti optional
      }
    } catch {
      setError('Unable to reach redemption server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  // Quick-test helper presets for development verification
  const loadPreset = (presetPublicId: string, presetCode: string) => {
    setPublicId(presetPublicId);
    setActivationCode(presetCode);
    setError(null);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8">
      
      {/* SUCCESS SCREEN */}
      {successData ? (
        <div className="bg-[#0e0e11] border border-[#382f22] rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-[0_20px_60px_rgba(200,169,126,0.15)] animate-in fade-in zoom-in-95 duration-500">
          <div className="w-16 h-16 rounded-full bg-[#c8a97e]/15 border border-[#c8a97e]/40 flex items-center justify-center mx-auto text-[#c8a97e]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e]">
              Access Granted
            </span>
            <h3 className="text-3xl font-serif text-[#f5f0e8]">
              {successData.releaseTitle} Unlocked
            </h3>
            <p className="text-sm text-[#9c9588] font-light">
              Your physical edition <span className="font-mono text-[#dfc299]">{successData.editionName} ({successData.serialNumber})</span> has been authenticated. Permanent 24-bit studio master access is now active.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/releases/${successData.releaseSlug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-xs font-mono tracking-widest uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-all shadow-[0_0_25px_rgba(200,169,126,0.3)] cursor-pointer"
            >
              <span>Enter Album Sanctuary</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        /* REDEMPTION FORM */
        <div className="bg-[#0c0c0e] border border-[#24201a] rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl relative">
          
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-full bg-[#181614] border border-[#332b21] flex items-center justify-center mx-auto text-[#c8a97e] mb-3">
              <KeyRound className="w-5 h-5" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif text-[#f5f0e8]">
              Activate Physical Copy
            </h3>
            <p className="text-xs sm:text-sm text-[#8a8376] font-light">
              Enter the concealed secret code printed beneath the scratch panel of your Album Card, CD, or THE RELIC.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleRedeem} className="space-y-5">
            {/* Public Unit Identifier */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#9c9588] flex items-center justify-between">
                <span>1. Public Unit ID (from QR Link)</span>
                <span className="text-[10px] text-[#736c61]">Non-secret identifier</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={publicId}
                  onChange={(e) => setPublicId(e.target.value)}
                  placeholder="e.g. atls-card-0427"
                  className="w-full px-4 py-3 bg-[#141416] border border-[#2b251e] rounded-xl text-sm font-mono text-[#f5f0e8] placeholder-[#575249] focus:outline-none focus:border-[#c8a97e] transition-colors"
                />
                <QrCode className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#736c61]" />
              </div>
            </div>

            {/* Secret Activation Code */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#c8a97e] flex items-center justify-between">
                <span>2. Secret Activation Code</span>
                <span className="text-[10px] text-[#736c61]">Concealed on product</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={activationCode}
                  onChange={handleCodeChange}
                  placeholder="ATLS-XXXX-XXXX"
                  maxLength={14}
                  className="w-full px-4 py-3 bg-[#141416] border border-[#382f22] rounded-xl text-base font-mono tracking-widest text-[#dfc299] placeholder-[#575249] focus:outline-none focus:border-[#c8a97e] transition-colors"
                />
                <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#c8a97e]" />
              </div>
            </div>

            {/* Error banner */}
            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-xs font-mono tracking-widest uppercase text-[#0a0a0a] bg-[#c8a97e] hover:bg-[#dfc299] font-medium transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(200,169,126,0.2)] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-[#0a0a0a] border-t-transparent rounded-full animate-spin"></span>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Claim Digital Entitlement</span>
                </>
              )}
            </button>
          </form>

          {/* Development Quick-Test helper box */}
          <div className="pt-6 border-t border-[#1f1b16] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#7e7769] block text-center">
              Demonstration Test Credentials
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => loadPreset('atls-card-0427', 'ATLS-7K9D-4M2P')}
                className="p-2.5 rounded-lg bg-[#141416] hover:bg-[#1a191c] border border-[#2b251e] text-left transition-colors cursor-pointer text-[#d8d2c6]"
              >
                <div className="text-[10px] text-[#c8a97e] font-semibold">Album Card #0427</div>
                <div className="text-[11px] text-[#8a8376]">ATLS-7K9D-4M2P</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('atls-relic-0001', 'ATLS-GOLD-8899')}
                className="p-2.5 rounded-lg bg-[#141416] hover:bg-[#1a191c] border border-[#2b251e] text-left transition-colors cursor-pointer text-[#d8d2c6]"
              >
                <div className="text-[10px] text-[#c8a97e] font-semibold">THE RELIC #0001</div>
                <div className="text-[11px] text-[#8a8376]">ATLS-GOLD-8899</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('atls-card-0099', 'ATLS-CLAIMED-99')}
                className="p-2.5 rounded-lg bg-[#141416] hover:bg-[#1a191c] border border-[#2b251e] text-left transition-colors cursor-pointer text-[#d8d2c6]"
              >
                <div className="text-[10px] text-amber-400 font-semibold">Already Claimed (Test)</div>
                <div className="text-[11px] text-[#8a8376]">Tests Duplicate Error</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('atls-card-0427', 'ATLS-WRONG-0000')}
                className="p-2.5 rounded-lg bg-[#141416] hover:bg-[#1a191c] border border-[#2b251e] text-left transition-colors cursor-pointer text-[#d8d2c6]"
              >
                <div className="text-[10px] text-red-400 font-semibold">Invalid Code (Test)</div>
                <div className="text-[11px] text-[#8a8376]">Tests Crypto Rejection</div>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
