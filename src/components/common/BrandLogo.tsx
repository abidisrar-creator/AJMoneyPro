import React, { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'w-10 h-10 rounded-xl',
  alt = 'AJ MoneyPro Logo',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div
        className={`${className} overflow-hidden bg-gradient-to-br from-blue-600 via-blue-900 to-slate-950 flex items-center justify-center shadow-lg ring-1 ring-white/15 shrink-0`}
        aria-label={alt}
      >
        <svg viewBox="0 0 64 64" className="w-5/6 h-5/6" aria-hidden="true">
          <path d="M13 30 A19 19 0 0 1 45 12" fill="none" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M25 12 L33 12 L40 34 L34 34 L31 27 L23 27 L20 34 L14 34 Z M25 22 L30 22 L28 16 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
          <path d="M39 12 L46 12 L46 29 C46 34 42 37 37 37 L37 32 C39 32 39 30 39 28 Z" fill="#22c55e" />
          <path d="M13 33 Q28 21 46 16 L45 13 L54 10 L52 20 L49 18 Q32 23 17 34 Z" fill="#84cc16" stroke="#ecfdf5" strokeWidth="0.8" />
          <text
            x="32"
            y="49"
            textAnchor="middle"
            fontSize="10"
            fontStyle="italic"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            <tspan fill="#ffffff">Money</tspan>
            <tspan fill="#4ade80">Pro</tspan>
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${className} overflow-hidden bg-[#062b7c] shadow-lg shadow-blue-950/30 ring-1 ring-slate-900/10 dark:ring-white/15 shrink-0`}
    >
      <img
        src="/brand-logo.png"
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover select-none"
      />
    </div>
  );
};
