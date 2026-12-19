import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import {
  AdvancedFilterSidebar,
  FacetFilterState,
} from '../components/AdvancedFilterSidebar';
import { ALL_PRODUCTS } from '../data/products';
import { matchesPriceRange } from '../utils/format';
import { getProductCapabilities } from '../utils/productSpecs';
import { PriceRangeKey, ProductCategory, SortOption } from '../types/product';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const q = searchParams.get('q') || '';
  const category = (searchParams.get('category') as ProductCategory | 'all') || 'all';
  const brandParam = searchParams.get('brand') || '';
  const accessoryType = searchParams.get('accessoryType') || 'all';
  const price = (searchParams.get('price') as PriceRangeKey) || 'all';
  const minPriceParam = searchParams.get('minPrice');
  const maxPriceParam = searchParams.get('maxPrice');
  const sort = (searchParams.get('sort') as SortOption) || 'best-selling';

  const facetState: FacetFilterState = useMemo(
    () => ({
      category,
      selectedBrands: brandParam
        ? brandParam
            .split(',')
            .map((b) => b.trim())
            .filter(Boolean)
        : [],
      accessoryType,
      minPrice: minPriceParam ? Number(minPriceParam) : null,
      maxPrice: maxPriceParam ? Number(maxPriceParam) : null,
      inStockOnly: searchParams.get('inStock') === '1',
      minRam: searchParams.get('ram') ? Number(searchParams.get('ram')) : null,
      minStorage: searchParams.get('storage') ? Number(searchParams.get('storage')) : null,
      minBattery: searchParams.get('battery') ? Number(searchParams.get('battery')) : null,
      minCharging: searchParams.get('charging') ? Number(searchParams.get('charging')) : null,
      minCamera: searchParams.get('camera') ? Number(searchParams.get('camera')) : null,
      features: searchParams.get('features')
        ? searchParams
            .get('features')!
            .split(',')
            .map((f) => f.trim())
            .filter(Boolean)
        : [],
    }),
    [
      category,
      brandParam,
      accessoryType,
      minPriceParam,
      maxPriceParam,
      searchParams,
    ]
  );

  const applyFacetChanges = (next: FacetFilterState) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (sort && sort !== 'best-selling') params.set('sort', sort);
    if (next.category !== 'all') params.set('category', next.category);
    if (next.selectedBrands.length > 0) params.set('brand', next.selectedBrands.join(','));
    if (next.accessoryType !== 'all') params.set('accessoryType', next.accessoryType);
    if (next.minPrice !== null) params.set('minPrice', String(next.minPrice));
    if (next.maxPrice !== null) params.set('maxPrice', String(next.maxPrice));
    if (next.minPrice === null && next.maxPrice === null && price !== 'all') {
      params.set('price', price);
    }
    if (next.inStockOnly) params.set('inStock', '1');
    if (next.minRam !== null) params.set('ram', String(next.minRam));
    if (next.minStorage !== null) params.set('storage', String(next.minStorage));
    if (next.minBattery !== null) params.set('battery', String(next.minBattery));
    if (next.minCharging !== null) params.set('charging', String(next.minCharging));
    if (next.minCamera !== null) params.set('camera', String(next.minCamera));
    if (next.features.length > 0) params.set('features', next.features.join(','));
    setSearchParams(params);
  };

  const resetAllFilters = () => {
    setSearchParams({});
  };

  const clearQuery = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next);
  };

  const filteredProducts = useMemo(() => {
    const query = q.trim().toLowerCase();

    const list = ALL_PRODUCTS.filter((p) => {
      if (facetState.category !== 'all' && p.category !== facetState.category) return false;

      if (
        facetState.selectedBrands.length > 0 &&
        !facetState.selectedBrands.some(
          (b) => b.toLowerCase() === p.brand.toLowerCase()
        )
      ) {
        return false;
      }

      if (
        facetState.accessoryType !== 'all' &&
        (p.accessoryType || '').toLowerCase() !== facetState.accessoryType.toLowerCase()
      ) {
        return false;
      }

      if (!matchesPriceRange(p.sellingPrice, price)) return false;
      if (facetState.minPrice !== null && p.sellingPrice < facetState.minPrice) return false;
      if (facetState.maxPrice !== null && p.sellingPrice > facetState.maxPrice) return false;

      if (facetState.inStockOnly && !p.inStock) return false;

      const caps = getProductCapabilities(p);
      if (facetState.minRam !== null && caps.ramGb < facetState.minRam) return false;
      if (facetState.minStorage !== null && caps.storageGb < facetState.minStorage) return false;
      if (facetState.minBattery !== null && caps.batteryMah < facetState.minBattery) return false;
      if (facetState.minCharging !== null && caps.chargingWatts < facetState.minCharging) return false;
      if (facetState.minCamera !== null && caps.maxCameraMp < facetState.minCamera) return false;

      for (const feat of facetState.features) {
        if (feat === '5g' && !caps.has5G) return false;
        if (feat === 'amoled' && !caps.hasAmoled) return false;
        if (feat === '120hz' && !caps.has120Hz) return false;
        if (feat === 'curved' && !caps.hasCurvedDisplay) return false;
        if (feat === 'ois' && !caps.hasOis) return false;
        if (feat === 'telephoto' && !caps.hasTelephoto) return false;
        if (feat === 'wireless' && !caps.hasWirelessCharging) return false;
        if (feat === 'ip68' && !caps.hasIp68) return false;
      }

      if (query) {
        const haystack = `${p.name} ${p.brand} ${p.ram} ${p.storage} ${p.accessoryType || ''} ${p.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    switch (sort) {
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
  }, [q, facetState, price, sort]);

  const customRangeLabel =
    minPriceParam || maxPriceParam
      ? `₹${Number(minPriceParam || 0).toLocaleString('en-IN')} – ${
          maxPriceParam ? `₹${Number(maxPriceParam).toLocaleString('en-IN')}` : '₹1,20,000+'
        }`
      : null;

  const pageHeading =
    q
      ? `Search results for "${q}"`
      : customRangeLabel
      ? `Smartphones (${customRangeLabel})`
      : accessoryType !== 'all'
      ? accessoryType
      : category === 'smartphone'
      ? 'All Smartphones'
      : category === 'accessory'
      ? 'Mobile Accessories'
      : 'All Products';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1.5 pb-2">
      <PageHead
        title={pageHeading}
        description="Browse genuine smartphones and accessories at Madni Mobile. Filter by brand, price range, RAM, battery, camera, and category."
      />

      {/* Mobile-Only Filter Toggle */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-input text-xs font-bold text-white"
        >
          <Filter className="w-3.5 h-3.5 text-brand-orange" />
          <span>Filters</span>
          {mobileFiltersOpen ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Filters & Grid */}
      <div className="grid lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar Filters (Sticky on desktop so scrolling products keeps filters fixed in view) */}
        <aside
          className={`lg:col-span-3 lg:sticky lg:top-[192px] lg:max-h-[calc(100vh-204px)] lg:overflow-y-auto lg:pr-1 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <AdvancedFilterSidebar
            filters={facetState}
            onChange={applyFacetChanges}
            onResetAll={resetAllFilters}
            activeQuery={q}
            onClearQuery={clearQuery}
          />
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 mx-auto flex items-center justify-center text-slate-300">
                <Search className="w-7 h-7" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">
                No Matching Products Found
              </h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Try clearing your active search query or adjusting your spec filters to explore our full catalog.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-6 py-2.5 rounded-xl bg-brand-orange text-white text-sm font-bold hover:bg-brand-orangeHover"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
