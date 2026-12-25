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
      ? 'h-12 w-12'
      : 'h-9 w-9 sm:h-10 sm:w-10';
  const titleSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
      ? 'text-2xl'
      : 'text-base sm:text-xl';

  return (
    <Link to="/" className="inline-flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0">
      <div
        className={`${iconDim} relative flex items-center justify-center rounded-xl bg-white/95 p-1 border border-white/40 shadow-[0_6px_18px_rgba(15,23,42,0.28)] group-hover:scale-105 transition-transform duration-200 shrink-0`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="oneCartGrad" x1="10" y1="20" x2="48" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f4065f" />
              <stop offset="55%" stopColor="#d60a6c" />
              <stop offset="100%" stopColor="#8b1270" />
            </linearGradient>
            <linearGradient id="onePhoneGrad" x1="26" y1="8" x2="54" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4870ff" />
              <stop offset="100%" stopColor="#6c2bd9" />
            </linearGradient>
          </defs>

          {/* Tilted 3D Smartphone Inside Cart */}
          <g transform="rotate(33 38 23)">
            <rect x="29" y="8.5" width="18" height="29" rx="3" fill="#43239c" opacity="0.9" />
            <rect x="27" y="7" width="18" height="29" rx="3" fill="url(#onePhoneGrad)" />
            <rect x="29.4" y="10.2" width="13.2" height="19.8" rx="1.2" fill="#FFFFFF" />
            <rect x="33.8" y="32.2" width="4.4" height="1.5" rx="0.75" fill="#FFFFFF" />
          </g>

          {/* Shopping Cart Handle, Basket & Rounded Base */}
          <path
            d="M11 21H15.5C17 21 18 22 18.5 23.5L23.2 40.5C23.8 42.5 25.4 43.5 27.5 43.5H43.5C45.5 43.5 47.2 42.2 47.8 40.2L51.5 28.5"
            stroke="url(#oneCartGrad)"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27.5 43.5H24C21.8 43.5 20.5 45.2 20.5 47.2C20.5 49.2 21.8 50.8 24 50.8H44.5"
            stroke="url(#oneCartGrad)"
            strokeWidth="4.4"
            strokeLinecap="round"
          />

          {/* Cart Wheels */}
          <circle cx="25.5" cy="54.2" r="3.4" fill="#a80d6b" />
          <circle cx="41.5" cy="54.2" r="3.4" fill="#90106e" />
        </svg>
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
  Xiaomi: '/images/brands/xiaomi.svg',
  OnePlus: '/images/brands/oneplus.svg',
  Motorola: '/images/brands/motorola.svg',
  iQOO: '/images/brands/iqoo.svg',
  POCO: '/images/brands/poco.svg',
  Nothing: '/images/brands/nothing.svg',
  Google: '/images/brands/google.svg',
  Infinix: '/images/brands/infinix.svg',
  TECNO: '/images/brands/tecno.svg',
  Lava: '/images/brands/lava.svg',
  Honor: '/images/brands/honor.svg',
  Nokia: '/images/brands/nokia.svg',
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
