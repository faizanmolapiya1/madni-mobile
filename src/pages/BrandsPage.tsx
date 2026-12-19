import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { BrandWordmark } from '../components/BrandLogo';
import { NotFoundPage } from './NotFoundPage';
import { ALL_PRODUCTS, SHOP_BRANDS } from '../data/products';

export const BrandsPage: React.FC = () => {
  const { brandSlug } = useParams<{ brandSlug?: string }>();

  const selectedBrand = useMemo(() => {
    if (!brandSlug) return null;
    return SHOP_BRANDS.find((b) => b.slug.toLowerCase() === brandSlug.toLowerCase()) || null;
  }, [brandSlug]);

  const brandProducts = useMemo(() => {
    if (!selectedBrand) return [];
    return ALL_PRODUCTS.filter(
      (p) => p.brand.toLowerCase() === selectedBrand.name.toLowerCase()
    );
  }, [selectedBrand]);

  if (brandSlug && !selectedBrand) {
    return <NotFoundPage />;
  }

  if (selectedBrand) {
    return (
      <div>
        <PageHead
          title={`${selectedBrand.name} Smartphones`}
          description={`Shop genuine ${selectedBrand.name} smartphones at Madni Mobile with official brand warranty.`}
        />

        {/* Brand Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className={`rounded-3xl bg-gradient-to-r ${selectedBrand.accentBg} backdrop-blur-xl border border-white/20 text-white p-7 sm:p-10 shadow-2xl`}>
            <Link
              to="/brands"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/80 hover:text-white mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Brand Collections</span>
            </Link>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="mb-3 inline-flex items-center justify-center glass-product-stage rounded-xl px-4 py-2.5 h-12">
                  <BrandWordmark brand={selectedBrand.name} className="h-7" />
                </div>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl">
                  {selectedBrand.name} Collection
                </h1>
                <p className="text-slate-200 text-sm sm:text-base mt-1">
                  {selectedBrand.tagline} • 100% Genuine Brand Warranty
                </p>
              </div>
              <div className="px-4 py-2.5 rounded-xl glass-panel text-sm font-bold self-start sm:self-auto">
                {brandProducts.length} Models Available
              </div>
            </div>
          </div>
        </section>

        {/* Brand Products Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {brandProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    );
  }

  // All Brands Directory
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <PageHead
        title="Brand Collections"
        description="Explore official brand collections at Madni Mobile including Apple, Samsung, Vivo, OPPO, Realme, Redmi, OnePlus, and Motorola."
      />

      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
          Official Storefronts
        </p>
        <h1 className="font-display font-extrabold text-3xl text-white">
          Brand Collections
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Tap any brand logo to open its dedicated smartphone collection.
        </p>
      </div>

      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3 mb-10">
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

      <div>
        <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-5">
          All Brand Smartphones
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ALL_PRODUCTS.filter((p) => p.category === 'smartphone').map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
