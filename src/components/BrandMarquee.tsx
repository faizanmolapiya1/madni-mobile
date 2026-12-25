import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SHOP_BRANDS } from '../data/products';

interface BrandMarqueeProps {
  showHeader?: boolean;
  eyebrow?: string;
  heading?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export const BrandMarquee: React.FC<BrandMarqueeProps> = ({
  showHeader = true,
  eyebrow = 'SHOP BY SMARTPHONE BRAND',
  heading = `${SHOP_BRANDS.length} Smartphone Brands Covered`,
  ctaLabel = 'View Complete Catalogue',
  ctaTo = '/brands',
}) => {
  const trackBrands = [...SHOP_BRANDS, ...SHOP_BRANDS];

  return (
    <div>
      {showHeader && (
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
              {eyebrow}
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              {heading}
            </h2>
          </div>
          <Link
            to={ctaTo}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-300 hover:text-brand-orange transition-colors"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Smooth Infinite Auto-Scrolling Logo Strip with Edge Fades */}
      <div className="relative group/marquee overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[#071633] via-[#071633]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[#071633] via-[#071633]/80 to-transparent"
        />

        <div className="flex items-center gap-4 sm:gap-5 w-max animate-brand-marquee group-hover/marquee:[animation-play-state:paused]">
          {trackBrands.map((brand, idx) => (
            <Link
              key={`${brand.slug}-${idx}`}
              to={`/brand/${brand.slug}`}
              aria-label={brand.name}
              title={brand.name}
              className="group/card bg-white rounded-2xl w-[176px] sm:w-[206px] h-[74px] sm:h-[82px] px-6 py-4 flex items-center justify-center shrink-0 border-2 border-white/95 shadow-[0_10px_28px_rgba(3,10,26,0.34)] transition-all duration-200 hover:border-cyan-400 hover:ring-4 hover:ring-cyan-400/20 hover:-translate-y-0.5 hover:scale-[1.03] focus:outline-none focus:border-cyan-400"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} official logo`}
                loading="eager"
                decoding="async"
                className="max-h-9 sm:max-h-10 max-w-full w-auto object-contain transition-transform duration-200 group-hover/card:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
