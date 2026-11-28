import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedReleaseSection } from '@/components/FeaturedReleaseSection';
import { PhysicalProductsSection } from '@/components/PhysicalProductsSection';
import { ArtistSection } from '@/components/ArtistSection';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'THE ATLAS — Music Beyond the Stream',
  description:
    'A new way to experience music — where physical and digital come together. High-resolution digital album worlds unlocked through collectible artifacts.',
  openGraph: {
    title: 'THE ATLAS — Music Beyond the Stream',
    description: 'Direct-to-fan independent music ecosystem and digital album sanctuary.',
    images: ['/images/ui-reference.jpg'],
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#f5f0e8] flex flex-col selection:bg-[#c8a97e]/30 selection:text-[#f5f0e8]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Cinematic Hero Section */}
        <HeroSection />

        {/* 2. Featured Release: The Threshold */}
        <FeaturedReleaseSection />

        {/* 3. Physical Artifacts: The Album Card & THE RELIC */}
        <PhysicalProductsSection />

        {/* 4. Philosophy & Artist Profile */}
        <ArtistSection />
      </main>

      <Footer />
    </div>
  );
}
