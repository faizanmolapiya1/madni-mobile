import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Truck,
  RefreshCw,
  Headphones,
  Tag,
  IndianRupee,
  SlidersHorizontal,
} from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { MobilePriceFinder } from '../components/MobilePriceFinder';
import { STORE_CONFIG } from '../config/storeConfig';
import { ACCESSORY_CATEGORIES, ALL_PRODUCTS, SHOP_BRANDS } from '../data/products';
import { PRICE_RANGES } from '../utils/format';
import { BrandName, SortOption } from '../types/product';

const HERO_SLIDES = [
  {
    badge: 'Flagship Spotlight • Motorola Signature 27',
    title: STORE_CONFIG.heroTitle,
    subtitle: STORE_CONFIG.heroSubtitle,
    image: '/images/motorola-signature-27.png',
    imageAlt: 'Motorola Signature 27 flagship smartphone in Pantone Coal Smoke',
    isCutout: true,
    spotlightTitle: 'Motorola Signature 27',
    spotlightSub: '200MP Periscope • 7000mAh • B&O Audio',
    primaryCta: { label: 'Shop Now', to: '/product/motorola-signature-27' },
    secondaryCta: { label: 'Explore Products', to: '/products' },
  },
  {
    badge: 'Pantone Capulet Olive • Tandem OLED',
    title: 'Next-Gen Pro Cameras & Seamless 5G Power',
    subtitle:
      'Discover the Motorola Signature 27 alongside Apple, Samsung, OnePlus, Vivo, OPPO, Realme & Redmi.',
    image: '/images/motorola-signature-27-olive.png',
    imageAlt: 'Motorola Signature 27 in Pantone Capulet Olive',
    isCutout: true,
    spotlightTitle: 'Signature 27 • Capulet Olive',
    spotlightSub: 'Snapdragon 8 Elite Extreme • 6.8" Tandem OLED',
    primaryCta: { label: 'View Signature 27', to: '/product/motorola-signature-27' },
    secondaryCta: { label: 'Browse All Brands', to: '/brands' },
  },
];

export const HomePage: React.FC = () => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<'All' | BrandName>('All');
  const [sortBy, setSortBy] = useState<SortOption>('best-selling');
  const carouselRef = useRef<HTMLDivElement>(null);

  const latestPhones = useMemo(
    () =>
      ALL_PRODUCTS.filter((p) => p.category === 'smartphone' && p.isLatest).sort(
        (a, b) => b.launchOrder - a.launchOrder
      ),
    []
  );

  const bestSellingSmartphones = useMemo(() => {
    let list = ALL_PRODUCTS.filter((p) => p.category === 'smartphone');
    if (selectedBrandFilter !== 'All') {
      list = list.filter((p) => p.brand === selectedBrandFilter);
    }

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.sellingPrice - b.sellingPrice);
      case 'price-desc':
        return [...list].sort((a, b) => b.sellingPrice - a.sellingPrice);
      case 'newest':
        return [...list].sort((a, b) => b.launchOrder - a.launchOrder);
      case 'best-selling':
      default:
        return [...list].sort((a, b) => {
          const scoreA = (a.isBestSeller ? 1000 : 0) + a.reviewsCount;
          const scoreB = (b.isBestSeller ? 1000 : 0) + b.reviewsCount;
          return scoreB - scoreA;
        });
    }
  }, [selectedBrandFilter, sortBy]);

  const accessories = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.category === 'accessory'),
    []
  );

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const offset = dir === 'left' ? -320 : 320;
    carouselRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div>
      <PageHead
        title="Premium Smartphones & Electronics Store"
        description="Upgrade your world with Madni Mobile. Shop genuine smartphones from Apple, Samsung, Vivo, OPPO, Realme, Redmi, OnePlus, Motorola & mobile accessories."
      />

      {/* ================= HERO SECTION (FROSTED GLASS SHOWCASE) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6">
        <div className="relative glass-panel-strong rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-brand-orange/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-1/4 w-72 h-72 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Hero Text */}
            <div className="lg:col-span-6 space-y-5 animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-bold text-orange-300">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                <span>{currentHero.badge}</span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[50px] leading-[1.08] tracking-tight text-white">
                {currentHero.title}
              </h1>

              <p className="text-slate-200 text-base sm:text-lg max-w-xl leading-relaxed">
                {currentHero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2">
                <Link
                  to={currentHero.primaryCta.to}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl bg-brand-orange/95 border border-orange-300/40 text-white font-bold text-xs sm:text-sm hover:bg-brand-orange shadow-lg shadow-brand-orange/30 hover:scale-[1.02] transition-all"
                >
                  <span>{currentHero.primaryCta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Link>
                <Link
                  to={currentHero.secondaryCta.to}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl glass-panel text-white font-bold text-xs sm:text-sm hover:bg-white/20 transition-all"
                >
                  <span>{currentHero.secondaryCta.label}</span>
                </Link>
              </div>

              {/* Hero Carousel Controls & Indicators */}
              <div className="flex items-center gap-4 pt-3">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`Hero slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        heroIndex === idx ? 'w-8 bg-brand-orange' : 'w-2.5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                    }
                    aria-label="Previous hero banner"
                    className="w-8 h-8 rounded-full glass-panel hover:bg-brand-orange flex items-center justify-center transition-colors text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next hero banner"
                    className="w-8 h-8 rounded-full glass-panel hover:bg-brand-orange flex items-center justify-center transition-colors text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Image Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden glass-card aspect-[16/10] flex items-center justify-center">
                <div className="absolute w-72 h-72 rounded-full bg-brand-orange/25 blur-3xl pointer-events-none" />
                <img
                  src={currentHero.image}
                  alt={currentHero.imageAlt}
                  className={`relative z-10 w-full h-full transition-transform duration-700 hover:scale-105 ${
                    currentHero.isCutout ? 'object-contain p-4 sm:p-6' : 'object-cover'
                  }`}
                />

                {/* Floating Glass Highlight Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 glass-panel-strong rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center shrink-0 font-display font-extrabold text-sm text-white shadow-md shadow-brand-orange/30">
                    5G
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{currentHero.spotlightTitle}</p>
                    <p className="text-[11px] text-slate-200">{currentHero.spotlightSub}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST VALUE STRIP ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { icon: ShieldCheck, title: '100% Genuine Devices', sub: 'Sealed box with official brand warranty' },
            { icon: Truck, title: 'Fast Insured Delivery', sub: 'Free shipping above ₹1,999' },
            { icon: RefreshCw, title: 'Smart Exchange Ready', sub: 'Sample trade-in upgrade assistance' },
            { icon: Headphones, title: 'WhatsApp Tech Support', sub: 'Instant help & order confirmation' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="glass-card rounded-2xl flex items-center gap-3 p-3.5">
              <div className="w-11 h-11 rounded-xl bg-brand-orange/20 border border-brand-orange/35 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-brand-orange" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white truncate">{title}</p>
                <p className="text-[11px] text-slate-300 truncate">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= SHOP BY BRAND ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
              Authorized Collections
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Shop By Brand
            </h2>
          </div>
          <Link
            to="/brands"
            className="inline-flex items-center gap-1 text-sm font-bold text-slate-200 hover:text-brand-orange transition-colors"
          >
            <span>All Brands</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3">
          {SHOP_BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              to={`/brand/${brand.slug}`}
              aria-label={brand.name}
              title={brand.name}
              className="group glass-card glass-card-hover rounded-xl p-1.5 flex items-center justify-center hover:-translate-y-0.5"
            >
              <div className="w-full h-11 sm:h-12 rounded-lg glass-product-stage flex items-center justify-center px-2.5 py-2 sm:px-3 sm:py-2.5">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-5 sm:max-h-6 max-w-full w-auto object-contain group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= LATEST LAUNCHES (HORIZONTAL SECTION) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="glass-panel rounded-3xl p-5 sm:p-8">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
                Fresh Arrivals
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Latest Launches
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll latest launches left"
                className="w-9 h-9 rounded-full glass-panel text-white flex items-center justify-center hover:bg-brand-orange transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll latest launches right"
                className="w-9 h-9 rounded-full glass-panel text-white flex items-center justify-center hover:bg-brand-orange transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <Link
                to="/products?sort=newest"
                className="hidden sm:inline-flex items-center gap-1 ml-2 text-sm font-bold text-slate-200 hover:text-brand-orange transition-colors"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar"
          >
            {latestPhones.map((phone) => (
              <ProductCard key={phone.id} product={phone} compact />
            ))}
          </div>
        </div>
      </section>

      {/* ================= LET'S FIND A MOBILE FOR YOU + SHOP BY PRICE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <MobilePriceFinder />

        <div>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
              Smart Budget Finder
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Shop By Price
            </h2>
          </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PRICE_RANGES.map((range, idx) => (
            <Link
              key={range.key}
              to={`/products?category=smartphone&price=${range.key}`}
              className="group relative overflow-hidden rounded-2xl glass-card glass-card-hover text-white p-5 hover:-translate-y-1"
            >
              <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-brand-orange/20 group-hover:bg-brand-orange/35 blur-md transition-colors" />
              <div className="flex items-center justify-between mb-3">
                <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-orange">
                  <IndianRupee className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-bold text-slate-300">0{idx + 1}</span>
              </div>
              <p className="font-display font-extrabold text-lg group-hover:text-brand-orange transition-colors">
                {range.label}
              </p>
              <p className="text-xs text-slate-300 mt-1">{range.sublabel}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-orange">
                Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* ================= BEST SELLING SMARTPHONES (FILTER & SORT GRID) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
              Customer Favorites
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Best Selling Smartphones
            </h2>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2.5 self-start lg:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-brand-orange" />
            <label htmlFor="home-sort" className="text-xs font-bold text-slate-300">
              Sort By:
            </label>
            <select
              id="home-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3.5 py-2 rounded-xl glass-input text-xs sm:text-sm font-semibold"
            >
              <option value="best-selling" className="bg-[#0b192c] text-white">Best Selling</option>
              <option value="price-asc" className="bg-[#0b192c] text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-[#0b192c] text-white">Price: High to Low</option>
              <option value="newest" className="bg-[#0b192c] text-white">Newest First</option>
            </select>
          </div>
        </div>

        {/* Category / Brand Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          {(['All', ...SHOP_BRANDS.map((b) => b.name)] as const).map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => setSelectedBrandFilter(brand)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedBrandFilter === brand
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30 border border-orange-300/40'
                  : 'glass-panel text-slate-200 hover:border-brand-orange hover:text-white'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellingSmartphones.slice(0, 8).map((phone) => (
            <ProductCard key={phone.id} product={phone} />
          ))}
        </div>

        <div className="mt-7 sm:mt-8 text-center">
          <Link
            to="/products?category=smartphone"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-5 py-2.5 sm:px-7 sm:py-3 rounded-lg sm:rounded-xl glass-panel text-white font-bold text-xs sm:text-sm hover:bg-brand-orange hover:border-brand-orange transition-all"
          >
            <span>Explore All Smartphones</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </section>

      {/* ================= ACCESSORIES SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="glass-panel rounded-3xl p-5 sm:p-8">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
                Complete Your Setup
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Mobile Accessories &amp; Audio
              </h2>
            </div>
            <Link
              to="/products?category=accessory"
              className="inline-flex items-center gap-1 text-sm font-bold text-slate-200 hover:text-brand-orange transition-colors"
            >
              <span>All Accessories</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 8 Accessory Category Quick Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-8">
            {ACCESSORY_CATEGORIES.map((cat) => (
              <Link
                key={cat.type}
                to={`/products?category=accessory&accessoryType=${encodeURIComponent(cat.type)}`}
                className="group glass-card glass-card-hover rounded-2xl p-3 text-center"
              >
                <div className="h-16 w-full glass-product-stage rounded-xl p-1.5 flex items-center justify-center mb-2">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-xs font-bold text-white group-hover:text-brand-orange transition-colors line-clamp-1">
                  {cat.label}
                </p>
                <p className="text-[10px] text-slate-300 line-clamp-1">{cat.description}</p>
              </Link>
            ))}
          </div>

          {/* All 8 Unique Accessories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {accessories.map((acc) => (
              <ProductCard key={acc.id} product={acc} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= SPECIAL OFFERS (EDITABLE SAMPLE PROMOTIONS) ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
              Editable Storefront Promotions
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
              Special Offers &amp; Deals
            </h2>
          </div>
          <span className="text-xs text-slate-300">
            Sample promotional banners — customizable in{' '}
            <code className="bg-white/10 border border-white/15 px-1.5 py-0.5 rounded text-orange-300">
              storeConfig.ts
            </code>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {STORE_CONFIG.sampleOffers.map((offer, index) => {
            const tintClass =
              offer.accentColor === 'orange'
                ? 'from-brand-orange/35 via-orange-600/20 to-white/[0.06] border-orange-400/35'
                : offer.accentColor === 'slate'
                ? 'from-slate-500/25 via-navy-800/40 to-white/[0.06] border-white/20'
                : 'from-blue-600/30 via-navy-800/40 to-white/[0.06] border-blue-300/25';

            return (
              <div
                key={offer.id}
                className={`rounded-2xl bg-gradient-to-br ${tintClass} backdrop-blur-xl border p-6 flex flex-col justify-between shadow-[0_12px_36px_rgba(2,8,23,0.45)] hover:-translate-y-1 transition-all ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold text-white">
                      <Tag className="w-3 h-3 text-brand-orange" />
                      {offer.tag}
                    </span>
                    <span className="text-[11px] font-mono bg-black/35 border border-white/15 px-2.5 py-1 rounded-md text-orange-200">
                      Sample Code: {offer.code}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed max-w-xl">
                    {offer.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-[11px] text-slate-300">{offer.disclaimer}</span>
                  <Link
                    to={offer.filterPath}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-white/90 text-navy-900 text-[11px] sm:text-xs font-bold hover:bg-brand-orange hover:text-white transition-colors shrink-0"
                  >
                    <span>Explore Deals</span>
                    <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
