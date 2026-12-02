import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturedReleaseSection } from '@/components/FeaturedReleaseSection';
import { PhysicalProductsSection } from '@/components/PhysicalProductsSection';
import { ArtistSection } from '@/components/ArtistSection';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: "LUIGII_D1 — Project '25 & D1",
  description:
    "Step inside the album worlds of Luigii_D1. Experience Project '25 (2026) in monochrome and D1 (2024) in electric cobalt, unlock physical editions, and preview what comes next.",
  openGraph: {
    title: "LUIGII_D1 — Project '25 & D1",
    description: 'Direct-to-fan album worlds and physical collectibles by Luigii_D1.',
    images: ['/images/project25-cover.jpg'],
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] flex flex-col selection:bg-white/20 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* 1. Clean Artist Hub Introduction */}
        <HeroSection />

        {/* 2. Centered Album Worlds: Project '25 (2026), D1 (2024) & Recipe for Nostalgia */}
        <FeaturedReleaseSection />

        {/* 3. Physical Editions & Redemption Gateway */}
        <PhysicalProductsSection />

        {/* 4. About Luigii_D1 & Booking */}
        <ArtistSection />
      </main>

      <Footer />
    </div>
  );
}
