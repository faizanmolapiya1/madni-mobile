import React from 'react';
import { Link } from 'react-router-dom';

interface MadniLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const MadniLogo: React.FC<MadniLogoProps> = ({ variant = 'dark', size = 'md' }) => {
  const isLight = variant === 'light';
  const iconDim =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
      ? 'h-11 w-11'
      : 'h-8 w-8 sm:h-9 sm:w-9';
  const titleSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
      ? 'text-2xl'
      : 'text-base sm:text-xl';

  return (
    <Link to="/" className="inline-flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0">
      <div
        className={`${iconDim} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-navy-800 via-navy-900 to-black border border-white/15 shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0`}
      >
        <svg
          viewBox="0 0 36 36"
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="9" y="4" width="18" height="28" rx="4" stroke="#FFFFFF" strokeWidth="2.2" />
          <path
            d="M14 27H22"
            stroke="#FF6B00"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M13 18V12L18 16L23 12V18"
            stroke="#FF6B00"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-brand-orange ring-2 ring-white" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap ${titleSize} ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          MADNI{' '}
          <span className="text-brand-orange">MOBILE</span>
        </span>
        <span
          className={`text-[8.5px] sm:text-[10px] font-semibold tracking-[0.08em] sm:tracking-[0.2em] uppercase mt-0.5 whitespace-nowrap ${
            isLight ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Phones &amp; Electronics
        </span>
      </div>
    </Link>
  );
};

const BRAND_LOGO_MAP: Record<string, string> = {
  Apple: '/images/brands/apple.svg',
  Samsung: '/images/brands/samsung.svg',
  Vivo: '/images/brands/vivo.svg',
  OPPO: '/images/brands/oppo.svg',
  Realme: '/images/brands/realme.svg',
  Redmi: '/images/brands/redmi.svg',
  OnePlus: '/images/brands/oneplus.svg',
  Motorola: '/images/brands/motorola.svg',
};

export const BrandWordmark: React.FC<{ brand: string; className?: string }> = ({
  brand,
  className = '',
}) => {
  const logoSrc = BRAND_LOGO_MAP[brand];
  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt={`${brand} logo`}
        className={`max-h-full max-w-full object-contain ${className}`}
      />
    );
  }
  return <span className={`font-display font-bold ${className}`}>{brand}</span>;
};
