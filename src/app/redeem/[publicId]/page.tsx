'use client';

import React, { use } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RedemptionForm } from '@/components/RedemptionForm';
import { QrCode } from 'lucide-react';

interface ScannedRedeemPageProps {
  params: Promise<{
    publicId: string;
  }>;
}

export default function ScannedRedeemPage({ params }: ScannedRedeemPageProps) {
  const resolvedParams = use(params);
  const publicId = resolvedParams.publicId;
  const isD1 = publicId.toLowerCase().startsWith('d1');

  return (
    <div
      className={`min-h-screen flex flex-col selection:bg-white/20 selection:text-white ${
        isD1 ? 'bg-[#030817] text-[#f0f6ff]' : 'bg-[#08080a] text-[#f4f4f5]'
      }`}
    >
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider mb-2 border ${
                isD1
                  ? 'bg-[#1d4ed8]/20 border-[#3b82f6]/40 text-[#93c5fd]'
                  : 'bg-white/10 border-white/25 text-white'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>QR Code Scanned</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-medium tracking-tight">
              Physical Edition Detected
            </h1>

            <p className="text-sm font-mono text-[#d4d4d8] bg-[#141418] py-1.5 px-4 rounded-full inline-block border border-[#27272e]">
              Unit Identifier: <span className="text-white font-bold">{publicId}</span>
            </p>

            <p className="text-xs sm:text-sm text-[#8a8a93] font-light leading-relaxed">
              Enter the secret activation code found on your physical Luigii_D1 edition to bind permanent digital access.
            </p>
          </div>

          <RedemptionForm initialPublicId={publicId} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
