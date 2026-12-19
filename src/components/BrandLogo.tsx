import React from 'react';
import { Link } from 'react-router-dom';

interface OneMobileLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const OneMobileLogo: React.FC<OneMobileLogoProps> = ({ variant = 'dark', size = 'md' }) => {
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
        className={`${iconDim} relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#102b56] via-[#0a1a36] to-[#040a14] border border-white/20 shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0`}
      >
        <svg
          viewBox="0 0 36 36"
          className="w-5 h-5 sm:w-6 sm:h-6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Sleek Smartphone Frame */}
          <rect x="9" y="4" width="18" height="28" rx="4" stroke="#FFFFFF" strokeWidth="2.1" />
          {/* Bottom Orange Gesture Bar */}
          <path d="M14 27.5H22" stroke="#FF6B00" strokeWidth="2.1" strokeLinecap="round" />
          {/* Crisp Geometric "1" Emblem inside display */}
          <path
            d="M15.2 13.8L18.6 10.6V22"
            stroke="#FF6B00"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.2 22H21.6"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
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
          ONE{' '}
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

export const MadniLogo = OneMobileLogo;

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
