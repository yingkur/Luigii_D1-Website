import React from 'react';
import Link from 'next/link';

interface AtlasLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function AtlasLogo({ className = '', size = 'md', showText = true }: AtlasLogoProps) {
  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-xs tracking-[0.25em]',
    md: 'text-sm tracking-[0.3em]',
    lg: 'text-base tracking-[0.35em]',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group transition-opacity hover:opacity-90 ${className}`}
    >
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        {/* Sacred geometry triangle with vertical staff and crossbar */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-[#c8a97e] group-hover:text-[#dfc299] transition-colors drop-shadow-[0_0_8px_rgba(200,169,126,0.4)]"
        >
          {/* Outer Triangle */}
          <polygon
            points="50,10 90,85 10,85"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Inner vertical axis */}
          <line
            x1="50"
            y1="22"
            x2="50"
            y2="85"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Crossbar */}
          <line
            x1="32"
            y1="55"
            x2="68"
            y2="55"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Lower accent horizontal */}
          <line
            x1="40"
            y1="70"
            x2="60"
            y2="70"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showText && (
        <span
          className={`font-mono uppercase font-semibold text-[#f5f0e8] ${textSizes[size]}`}
          style={{ letterSpacing: '0.28em' }}
        >
          THE ATLAS
        </span>
      )}
    </Link>
  );
}
