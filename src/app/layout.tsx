import type { Metadata } from 'next';
import { Playfair_Display, Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LUIGII_D1 — Sonic Worlds & Physical Collectibles',
  description:
    "Official direct-to-fan home of Luigii_D1. Step into the monochrome world of Project '25 (2026) and the cobalt blue world of D1 (2024).",
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#08080a] text-[#f4f4f5] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
