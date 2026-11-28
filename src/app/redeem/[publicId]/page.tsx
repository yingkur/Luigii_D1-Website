'use client';

import React, { use } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RedemptionForm } from '@/components/RedemptionForm';
import { QrCode, ShieldCheck, Sparkles } from 'lucide-react';

interface ScannedRedeemPageProps {
  params: Promise<{
    publicId: string;
  }>;
}

export default function ScannedRedeemPage({ params }: ScannedRedeemPageProps) {
  const resolvedParams = use(params);
  const publicId = resolvedParams.publicId;

  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col selection:bg-[#c8a97e]/30 selection:text-[#f5f0e8]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          
          {/* Scanned QR Recognition Header */}
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#c8a97e]/10 border border-[#c8a97e]/30 rounded-full text-xs font-mono text-[#c8a97e] uppercase tracking-wider mb-2">
              <QrCode className="w-3.5 h-3.5" />
              <span>QR Code Scanned</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif text-[#f5f0e8] tracking-tight">
              Physical Edition Detected
            </h1>

            <p className="text-sm font-mono text-[#dfc299] bg-[#141416] py-1.5 px-4 rounded-full inline-block border border-[#2b241c]">
              Unit Identifier: <span className="text-[#f5f0e8] font-bold">{publicId}</span>
            </p>

            <p className="text-xs sm:text-sm text-[#9c9588] font-light leading-relaxed">
              To complete activation and bind digital album access to this device, enter the
              activation code found on your physical product.
            </p>
          </div>

          {/* Form pre-seeded with this scanned publicId */}
          <RedemptionForm initialPublicId={publicId} />

        </div>
      </main>

      <Footer />
    </div>
  );
}
