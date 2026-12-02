import React from 'react';
import Link from 'next/link';

interface AtlasLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  accentColor?: string;
  textColor?: string;
}

export function AtlasLogo({
  className = '',
  size = 'md',
  showText = true,
  accentColor = '#fafafa',
  textColor = '#f4f4f5',
}: AtlasLogoProps) {
  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-9 h-9',
  };

  const textSizes = {
    sm: 'text-xs tracking-[0.26em]',
    md: 'text-sm tracking-[0.3em]',
    lg: 'text-base tracking-[0.34em]',
  };

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group transition-opacity hover:opacity-85 ${className}`}
    >
      <div className={`relative flex items-center justify-center ${iconSizes[size]}`}>
        {/* Minimal portal frame mark */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transition-colors"
          style={{ color: accentColor }}
        >
          <rect
            x="14"
            y="14"
            width="72"
            height="72"
            rx="16"
            stroke="currentColor"
            strokeWidth="5"
          />
          <circle
            cx="50"
            cy="50"
            r="16"
            stroke="currentColor"
            strokeWidth="5"
          />
          <line
            x1="50"
            y1="14"
            x2="50"
            y2="34"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showText && (
        <span
          className={`font-display uppercase font-medium ${textSizes[size]}`}
          style={{ color: textColor, letterSpacing: '0.28em' }}
        >
          LUIGII_D1
        </span>
      )}
    </Link>
  );
}
