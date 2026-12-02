'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  QrCode,
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lock,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RedemptionFormProps {
  initialPublicId?: string;
}

export function RedemptionForm({ initialPublicId = '' }: RedemptionFormProps) {
  const [publicId, setPublicId] = useState(initialPublicId);
  const [activationCode, setActivationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    releaseId?: string;
    releaseSlug: string;
    releaseTitle: string;
    serialNumber: string;
    editionName: string;
  } | null>(null);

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

      setSuccessData({
        releaseId: data.releaseId,
        releaseSlug: data.releaseSlug,
        releaseTitle: data.releaseTitle,
        serialNumber: data.serialNumber,
        editionName: data.editionName,
      });

      if (typeof window !== 'undefined') {
        const existing = JSON.parse(localStorage.getItem('atlas_claimed_units') || '[]');
        existing.push({
          publicId,
          serialNumber: data.serialNumber,
          releaseId: data.releaseId || data.releaseSlug,
          releaseSlug: data.releaseSlug,
          claimedAt: new Date().toISOString(),
        });
        localStorage.setItem('atlas_claimed_units', JSON.stringify(existing));
      }

      try {
        const colors =
          data.releaseSlug === 'd1'
            ? ['#3b82f6', '#93c5fd', '#ffffff']
            : ['#ffffff', '#d4d4d8', '#71717a'];
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors,
        });
      } catch {
        // confetti optional
      }
    } catch {
      setError('Unable to reach redemption server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (presetPublicId: string, presetCode: string) => {
    setPublicId(presetPublicId);
    setActivationCode(presetCode);
    setError(null);
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-8">
      {successData ? (
        <div className="bg-[#0e0e12] border border-[#2c2c34] rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-white/10 border border-white/25 flex items-center justify-center mx-auto text-white">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#a1a1aa]">
              Access Granted
            </span>
            <h3 className="text-3xl font-display text-white">
              {successData.releaseTitle} Unlocked
            </h3>
            <p className="text-sm text-[#9ca3af] font-light">
              Your physical edition{' '}
              <span className="font-mono text-white">
                {successData.editionName} ({successData.serialNumber})
              </span>{' '}
              has been verified. Full master access is now active inside this album world.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/releases/${successData.releaseSlug}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-xs font-mono tracking-widest uppercase text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-colors cursor-pointer"
            >
              <span>Enter {successData.releaseTitle} World</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-[#0d0d10] border border-[#24242b] rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl relative">
          <div className="space-y-2 text-center">
            <div className="w-12 h-12 rounded-full bg-[#16161b] border border-[#2c2c34] flex items-center justify-center mx-auto text-white mb-3">
              <KeyRound className="w-5 h-5" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-display text-white">
              Activate Physical Copy
            </h3>
            <p className="text-xs sm:text-sm text-[#8a8a93] font-light">
              Enter the unit ID and concealed secret code printed on your Project &apos;25 or D1 Album Card or Relic.
            </p>
          </div>

          <form onSubmit={handleRedeem} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-[#a1a1aa] flex items-center justify-between">
                <span>1. Public Unit ID (from QR Link)</span>
                <span className="text-[10px] text-[#71717a]">Non-secret</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={publicId}
                  onChange={(e) => setPublicId(e.target.value)}
                  placeholder="e.g. p25-card-0427"
                  className="w-full px-4 py-3 bg-[#141418] border border-[#27272e] rounded-xl text-sm font-mono text-white placeholder-[#52525b] focus:outline-none focus:border-white/60 transition-colors"
                />
                <QrCode className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase tracking-wider text-white flex items-center justify-between">
                <span>2. Secret Activation Code</span>
                <span className="text-[10px] text-[#71717a]">Concealed on card</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={activationCode}
                  onChange={handleCodeChange}
                  placeholder="ATLS-XXXX-XXXX"
                  maxLength={14}
                  className="w-full px-4 py-3 bg-[#141418] border border-[#32323b] rounded-xl text-base font-mono tracking-widest text-white placeholder-[#52525b] focus:outline-none focus:border-white transition-colors"
                />
                <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a1a1aa]" />
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-300">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-xs font-mono tracking-widest uppercase text-[#08080a] bg-white hover:bg-[#e4e4e7] font-medium transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-[#08080a] border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Claim Digital Access</span>
                </>
              )}
            </button>
          </form>

          {/* Test Presets for Both Worlds */}
          <div className="pt-6 border-t border-[#1e1e24] space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] block text-center">
              Demo Test Credentials
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => loadPreset('p25-card-0427', 'ATLS-7K9D-4M2P')}
                className="p-2.5 rounded-lg bg-[#141418] hover:bg-[#1a1a20] border border-[#27272e] text-left transition-colors cursor-pointer text-[#e4e4e7]"
              >
                <div className="text-[10px] text-white font-semibold">Project &apos;25 Card #0427</div>
                <div className="text-[11px] text-[#8a8a93]">ATLS-7K9D-4M2P</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('d1-card-0108', 'ATLS-BLUE-2024')}
                className="p-2.5 rounded-lg bg-[#07112b] hover:bg-[#0c1a3d] border border-[#1e3a8a] text-left transition-colors cursor-pointer text-[#dbeafe]"
              >
                <div className="text-[10px] text-[#60a5fa] font-semibold">D1 Cobalt Card #0108</div>
                <div className="text-[11px] text-[#93c5fd]/80]">ATLS-BLUE-2024</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('p25-card-0099', 'ATLS-CLAIMED-99')}
                className="p-2.5 rounded-lg bg-[#141418] hover:bg-[#1a1a20] border border-[#27272e] text-left transition-colors cursor-pointer text-[#d4d4d8]"
              >
                <div className="text-[10px] text-amber-400 font-semibold">Already Claimed (Test)</div>
                <div className="text-[11px] text-[#71717a]">Tests Duplicate Guard</div>
              </button>

              <button
                type="button"
                onClick={() => loadPreset('p25-card-0427', 'ATLS-WRONG-0000')}
                className="p-2.5 rounded-lg bg-[#141418] hover:bg-[#1a1a20] border border-[#27272e] text-left transition-colors cursor-pointer text-[#d4d4d8]"
              >
                <div className="text-[10px] text-red-400 font-semibold">Invalid Code (Test)</div>
                <div className="text-[11px] text-[#71717a]">Tests Hash Rejection</div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
