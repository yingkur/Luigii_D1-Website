import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RedemptionForm } from '@/components/RedemptionForm';
import { QrCode, Sparkles, Shield, KeyRound } from 'lucide-react';

export const metadata = {
  title: 'Activate Physical Copy — THE ATLAS',
  description:
    'Redeem your Album Card, Deluxe CD, or THE RELIC collectible to unlock permanent master digital album access.',
};

export default function RedeemPage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col selection:bg-[#c8a97e]/30 selection:text-[#f5f0e8]">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#c8a97e] flex items-center justify-center gap-2">
              <QrCode className="w-4 h-4" />
              Direct Gateway
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif text-[#f5f0e8] tracking-tight">
              Physical Copy Redemption
            </h1>
            <p className="text-[#9c9588] font-light leading-relaxed text-sm sm:text-base">
              Connect your tangible music artifact to your digital portal. Enter your public unit ID
              or scan the QR code printed on your product, then enter your concealed activation code.
            </p>
          </div>

          {/* Interactive Form Component */}
          <RedemptionForm />

          {/* User Journey Walkthrough */}
          <div className="pt-12 border-t border-[#1a1714] grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-xs text-[#8a8376]">
            <div className="space-y-2 p-6 rounded-2xl bg-[#0b0a0c] border border-[#1e1a15]">
              <span className="w-6 h-6 rounded-full bg-[#181512] text-[#c8a97e] font-mono flex items-center justify-center mx-auto text-xs border border-[#332a1f]">
                1
              </span>
              <h4 className="font-serif text-[#d8d2c6] text-sm">Scan QR Code</h4>
              <p className="font-light leading-relaxed">
                Your camera opens the official artist portal identifying your serialized unit.
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-2xl bg-[#0b0a0c] border border-[#1e1a15]">
              <span className="w-6 h-6 rounded-full bg-[#181512] text-[#c8a97e] font-mono flex items-center justify-center mx-auto text-xs border border-[#332a1f]">
                2
              </span>
              <h4 className="font-serif text-[#d8d2c6] text-sm">Enter Secret Code</h4>
              <p className="font-light leading-relaxed">
                Concealed beneath the tamper-evident scratch panel on the reverse of the product.
              </p>
            </div>

            <div className="space-y-2 p-6 rounded-2xl bg-[#0b0a0c] border border-[#1e1a15]">
              <span className="w-6 h-6 rounded-full bg-[#181512] text-[#c8a97e] font-mono flex items-center justify-center mx-auto text-xs border border-[#332a1f]">
                3
              </span>
              <h4 className="font-serif text-[#d8d2c6] text-sm">Permanent Access</h4>
              <p className="font-light leading-relaxed">
                Listen immediately in your browser on mobile and desktop without mandatory registration.
              </p>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
