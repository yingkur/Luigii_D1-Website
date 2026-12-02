import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RedemptionForm } from '@/components/RedemptionForm';
import { QrCode } from 'lucide-react';

export const metadata = {
  title: 'Activate Physical Copy — LUIGII_D1',
  description:
    "Redeem your Project '25 or D1 Album Card or THE RELIC collectible to unlock full lossless digital album worlds.",
};

export default function RedeemPage() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col selection:bg-white/20 selection:text-white">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#a1a1aa] flex items-center justify-center gap-2">
              <QrCode className="w-4 h-4 text-white" />
              Direct Gateway
            </span>
            <h1 className="text-4xl sm:text-5xl font-display font-medium text-white tracking-tight">
              Physical Copy Redemption
            </h1>
            <p className="text-[#8a8a93] font-light leading-relaxed text-sm sm:text-base">
              Connect your tangible Luigii_D1 edition to its digital world. Scan the QR code
              on your copy or enter your unit ID and concealed activation code below.
            </p>
          </div>

          <RedemptionForm />

          <div className="pt-12 border-t border-[#1c1c22] grid grid-cols-1 md:grid-cols-3 gap-6 text-center text-xs text-[#8a8a93]">
            <div className="space-y-2 p-6 rounded-2xl bg-[#0d0d10] border border-[#222229]">
              <span className="w-6 h-6 rounded-full bg-[#17171c] text-white font-mono flex items-center justify-center mx-auto text-xs border border-[#2e2e36]">
                1
              </span>
              <h4 className="font-display text-white text-sm">Scan QR Code</h4>
              <p className="font-light leading-relaxed">
                Opens your serialized unit page and detects whether your copy belongs to Project &apos;25 or D1.
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-2xl bg-[#0d0d10] border border-[#222229]">
              <span className="w-6 h-6 rounded-full bg-[#17171c] text-white font-mono flex items-center justify-center mx-auto text-xs border border-[#2e2e36]">
                2
              </span>
              <h4 className="font-display text-white text-sm">Enter Secret Code</h4>
              <p className="font-light leading-relaxed">
                Printed under the tamper seal on the back of your Album Card or USB-C Relic.
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-2xl bg-[#0d0d10] border border-[#222229]">
              <span className="w-6 h-6 rounded-full bg-[#17171c] text-white font-mono flex items-center justify-center mx-auto text-xs border border-[#2e2e36]">
                3
              </span>
              <h4 className="font-display text-white text-sm">Enter the World</h4>
              <p className="font-light leading-relaxed">
                Unlocks exclusive tracks, high-res visuals, and lossless masters directly in your browser.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
