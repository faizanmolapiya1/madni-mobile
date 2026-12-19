import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';

const SLIDER_MIN = 0;
const SLIDER_MAX = 120000;
const STEP = 1000;

export const MobilePriceFinder: React.FC = () => {
  const navigate = useNavigate();
  const [minPrice, setMinPrice] = useState<number>(SLIDER_MIN);
  const [maxPrice, setMaxPrice] = useState<number>(SLIDER_MAX);

  const matchingCount = useMemo(() => {
    const upper = maxPrice >= SLIDER_MAX ? Infinity : maxPrice;
    return ALL_PRODUCTS.filter(
      (p) =>
        p.category === 'smartphone' &&
        p.sellingPrice >= minPrice &&
        p.sellingPrice <= upper
    ).length;
  }, [minPrice, maxPrice]);

  const handleMinChange = (val: number) => {
    const clamped = Math.max(SLIDER_MIN, Math.min(val, maxPrice - STEP));
    setMinPrice(clamped);
  };

  const handleMaxChange = (val: number) => {
    const clamped = Math.min(SLIDER_MAX, Math.max(val, minPrice + STEP));
    setMaxPrice(clamped);
  };

  const handleMinInput = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (!digits) {
      setMinPrice(0);
      return;
    }
    handleMinChange(Number(digits));
  };

  const handleMaxInput = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '');
    if (!digits) {
      setMaxPrice(SLIDER_MAX);
      return;
    }
    const parsed = Math.min(SLIDER_MAX, Number(digits));
    setMaxPrice(Math.max(minPrice + STEP, parsed));
  };

  const handleFindMobiles = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({ category: 'smartphone' });
    if (minPrice > 0) params.set('minPrice', String(minPrice));
    if (maxPrice < SLIDER_MAX) params.set('maxPrice', String(maxPrice));
    navigate(`/products?${params.toString()}`);
  };

  const leftPercent = (minPrice / SLIDER_MAX) * 100;
  const rightPercent = 100 - (maxPrice / SLIDER_MAX) * 100;

  return (
    <div className="glass-panel-strong rounded-3xl p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
          Let&apos;s Find a Mobile for You!
        </h2>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-300">
          <Smartphone className="w-3.5 h-3.5" />
          <span>{matchingCount} smartphones match</span>
        </span>
      </div>

      <form onSubmit={handleFindMobiles} className="glass-card rounded-2xl p-4 sm:p-6 space-y-5">
        <p className="text-sm font-bold text-white">Price</p>

        {/* Min / Max Price Input Boxes */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-[130px]">
            <span className="font-bold text-slate-200 text-base">₹</span>
            <input
              type="text"
              inputMode="numeric"
              aria-label="Minimum price"
              value={minPrice.toLocaleString('en-IN')}
              onChange={(e) => handleMinInput(e.target.value)}
              className="w-full h-10 sm:h-11 px-3.5 rounded-xl glass-input text-sm font-semibold"
            />
          </div>

          <span className="text-sm font-bold text-slate-300 shrink-0">to</span>

          <div className="flex items-center gap-2 flex-1 min-w-[130px]">
            <span className="font-bold text-slate-200 text-base">₹</span>
            <input
              type="text"
              inputMode="numeric"
              aria-label="Maximum price"
              value={
                maxPrice >= SLIDER_MAX
                  ? '120,000+'
                  : maxPrice.toLocaleString('en-IN')
              }
              onChange={(e) => handleMaxInput(e.target.value)}
              className="w-full h-10 sm:h-11 px-3.5 rounded-xl glass-input text-sm font-semibold"
            />
          </div>
        </div>

        {/* Dual Range Slider */}
        <div className="relative h-7 flex items-center select-none">
          {/* Base Track */}
          <div className="w-full h-2 rounded-full bg-white/20 relative">
            {/* Active Green Track */}
            <div
              className="absolute top-0 bottom-0 rounded-full bg-[#16c60c] shadow-[0_0_12px_rgba(22,198,12,0.65)]"
              style={{
                left: `${leftPercent}%`,
                right: `${rightPercent}%`,
              }}
            />
          </div>

          {/* Min Range Input */}
          <input
            type="range"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            step={STEP}
            value={minPrice}
            aria-label="Minimum price slider"
            onChange={(e) => handleMinChange(Number(e.target.value))}
            className="dual-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none z-20"
          />

          {/* Max Range Input */}
          <input
            type="range"
            min={SLIDER_MIN}
            max={SLIDER_MAX}
            step={STEP}
            value={maxPrice}
            aria-label="Maximum price slider"
            onChange={(e) => handleMaxChange(Number(e.target.value))}
            className="dual-range-thumb absolute inset-0 w-full appearance-none bg-transparent pointer-events-none z-30"
          />
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          className="w-full py-2.5 sm:py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover border border-orange-300/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_22px_rgba(255,107,0,0.3)] text-white font-bold text-xs sm:text-sm transition-all active:scale-[0.99]"
        >
          Find Mobiles
        </button>
      </form>
    </div>
  );
};
