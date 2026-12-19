import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Filter, Search, X } from 'lucide-react';
import { ACCESSORY_CATEGORIES, ALL_PRODUCTS, SHOP_BRANDS } from '../data/products';
import { ProductCategory } from '../types/product';
import { getProductCapabilities } from '../utils/productSpecs';

export interface FacetFilterState {
  category: ProductCategory | 'all';
  selectedBrands: string[];
  accessoryType: string;
  minPrice: number | null;
  maxPrice: number | null;
  inStockOnly: boolean;
  minRam: number | null;
  minStorage: number | null;
  minBattery: number | null;
  minCharging: number | null;
  minCamera: number | null;
  features: string[];
}

interface AdvancedFilterSidebarProps {
  filters: FacetFilterState;
  onChange: (next: FacetFilterState) => void;
  onResetAll: () => void;
  activeQuery?: string;
  onClearQuery?: () => void;
}

const MIN_PRICE_OPTIONS = [0, 5000, 10000, 15000, 20000, 30000, 50000, 80000];
const MAX_PRICE_OPTIONS = [5000, 10000, 15000, 20000, 30000, 50000, 80000, 120000, 150000];

const ALL_BRAND_OPTIONS = Array.from(
  new Set([
    ...SHOP_BRANDS.map((b) => b.name),
    ...ALL_PRODUCTS.map((p) => p.brand),
  ])
);

interface FilterOption {
  id: string;
  label: string;
  count: number;
  checked: boolean;
  onToggle: () => void;
}

export const AdvancedFilterSidebar: React.FC<AdvancedFilterSidebarProps> = ({
  filters,
  onChange,
  onResetAll,
  activeQuery,
  onClearQuery,
}) => {
  const [filterSearch, setFilterSearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    price: true,
    brands: true,
    type: true,
    availability: true,
    ram: true,
    storage: false,
    display: false,
    camera: false,
    battery: false,
    charging: false,
    connectivity: true,
  });

  const capabilitiesMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof getProductCapabilities>>();
    ALL_PRODUCTS.forEach((p) => map.set(p.id, getProductCapabilities(p)));
    return map;
  }, []);

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleBrand = (brandName: string) => {
    const exists = filters.selectedBrands.includes(brandName);
    const nextBrands = exists
      ? filters.selectedBrands.filter((b) => b !== brandName)
      : [...filters.selectedBrands, brandName];
    onChange({ ...filters, selectedBrands: nextBrands });
  };

  const toggleFeature = (featKey: string) => {
    const exists = filters.features.includes(featKey);
    const nextFeatures = exists
      ? filters.features.filter((f) => f !== featKey)
      : [...filters.features, featKey];
    onChange({ ...filters, features: nextFeatures });
  };

  const categoryScopedProducts = useMemo(() => {
    if (filters.category === 'all') return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter((p) => p.category === filters.category);
  }, [filters.category]);

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_BRAND_OPTIONS.forEach((b) => {
      counts[b] = categoryScopedProducts.filter((p) => p.brand === b).length;
    });
    return counts;
  }, [categoryScopedProducts]);

  const visibleBrandOptions = useMemo(
    () =>
      ALL_BRAND_OPTIONS.filter(
        (b) => (brandCounts[b] || 0) > 0 || filters.selectedBrands.includes(b)
      ),
    [brandCounts, filters.selectedBrands]
  );

  const filteredBrandList = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q) return visibleBrandOptions;
    return visibleBrandOptions.filter((b) => b.toLowerCase().includes(q));
  }, [brandSearch, visibleBrandOptions]);

  const countBy = (predicate: (id: string, idx: number) => boolean) =>
    categoryScopedProducts.filter((p, i) => predicate(p.id, i)).length;

  const sections: {
    key: string;
    title: string;
    type: 'price' | 'brands' | 'checkboxes';
    options?: FilterOption[];
  }[] = [
    { key: 'price', title: 'Price', type: 'price' },
    { key: 'brands', title: 'Brands', type: 'brands' },
    {
      key: 'type',
      title: 'Category & Type',
      type: 'checkboxes',
      options: [
        {
          id: 'cat-smartphone',
          label: 'Smartphones',
          count: ALL_PRODUCTS.filter((p) => p.category === 'smartphone').length,
          checked: filters.category === 'smartphone',
          onToggle: () =>
            onChange({
              ...filters,
              category: filters.category === 'smartphone' ? 'all' : 'smartphone',
              accessoryType: 'all',
            }),
        },
        {
          id: 'cat-accessory',
          label: 'Accessories',
          count: ALL_PRODUCTS.filter((p) => p.category === 'accessory').length,
          checked: filters.category === 'accessory',
          onToggle: () =>
            onChange({
              ...filters,
              category: filters.category === 'accessory' ? 'all' : 'accessory',
            }),
        },
        ...ACCESSORY_CATEGORIES.map((acc) => ({
          id: `acc-${acc.type}`,
          label: acc.label,
          count: ALL_PRODUCTS.filter((p) => p.accessoryType === acc.type).length,
          checked: filters.accessoryType === acc.type,
          onToggle: () =>
            onChange({
              ...filters,
              category: filters.accessoryType === acc.type ? filters.category : 'accessory',
              accessoryType: filters.accessoryType === acc.type ? 'all' : acc.type,
            }),
        })),
      ],
    },
    {
      key: 'availability',
      title: 'Availability',
      type: 'checkboxes',
      options: [
        {
          id: 'in-stock',
          label: 'Exclude Out Of Stock',
          count: ALL_PRODUCTS.filter((p) => p.inStock).length,
          checked: filters.inStockOnly,
          onToggle: () => onChange({ ...filters, inStockOnly: !filters.inStockOnly }),
        },
      ],
    },
    {
      key: 'ram',
      title: 'RAM',
      type: 'checkboxes',
      options: [4, 6, 8, 12, 16].map((gb) => ({
        id: `ram-${gb}`,
        label: gb === 16 ? '16 GB' : `${gb} GB & Above`,
        count: countBy((id) => (capabilitiesMap.get(id)?.ramGb || 0) >= gb),
        checked: filters.minRam === gb,
        onToggle: () =>
          onChange({ ...filters, minRam: filters.minRam === gb ? null : gb }),
      })),
    },
    {
      key: 'storage',
      title: 'Internal Storage',
      type: 'checkboxes',
      options: [64, 128, 256, 512].map((gb) => ({
        id: `storage-${gb}`,
        label: `${gb} GB & Above`,
        count: countBy((id) => (capabilitiesMap.get(id)?.storageGb || 0) >= gb),
        checked: filters.minStorage === gb,
        onToggle: () =>
          onChange({ ...filters, minStorage: filters.minStorage === gb ? null : gb }),
      })),
    },
    {
      key: 'display',
      title: 'Display',
      type: 'checkboxes',
      options: [
        {
          id: 'feat-amoled',
          label: 'AMOLED / OLED',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasAmoled)),
          checked: filters.features.includes('amoled'),
          onToggle: () => toggleFeature('amoled'),
        },
        {
          id: 'feat-120hz',
          label: '120Hz Refresh Rate',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.has120Hz)),
          checked: filters.features.includes('120hz'),
          onToggle: () => toggleFeature('120hz'),
        },
        {
          id: 'feat-curved',
          label: 'Curved Display',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasCurvedDisplay)),
          checked: filters.features.includes('curved'),
          onToggle: () => toggleFeature('curved'),
        },
      ],
    },
    {
      key: 'camera',
      title: 'Rear Camera',
      type: 'checkboxes',
      options: [
        {
          id: 'cam-48',
          label: '48 MP & Above',
          count: countBy((id) => (capabilitiesMap.get(id)?.maxCameraMp || 0) >= 48),
          checked: filters.minCamera === 48,
          onToggle: () =>
            onChange({ ...filters, minCamera: filters.minCamera === 48 ? null : 48 }),
        },
        {
          id: 'cam-200',
          label: '200 MP Camera',
          count: countBy((id) => (capabilitiesMap.get(id)?.maxCameraMp || 0) >= 200),
          checked: filters.minCamera === 200,
          onToggle: () =>
            onChange({ ...filters, minCamera: filters.minCamera === 200 ? null : 200 }),
        },
        {
          id: 'feat-ois',
          label: 'OIS Stabilization',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasOis)),
          checked: filters.features.includes('ois'),
          onToggle: () => toggleFeature('ois'),
        },
        {
          id: 'feat-telephoto',
          label: 'Telephoto / Periscope',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasTelephoto)),
          checked: filters.features.includes('telephoto'),
          onToggle: () => toggleFeature('telephoto'),
        },
      ],
    },
    {
      key: 'battery',
      title: 'Battery Size',
      type: 'checkboxes',
      options: [4000, 5000, 6000, 7000].map((mah) => ({
        id: `bat-${mah}`,
        label: mah === 7000 ? '7000 mAh' : `${mah} mAh & Above`,
        count: countBy((id) => (capabilitiesMap.get(id)?.batteryMah || 0) >= mah),
        checked: filters.minBattery === mah,
        onToggle: () =>
          onChange({ ...filters, minBattery: filters.minBattery === mah ? null : mah }),
      })),
    },
    {
      key: 'charging',
      title: 'Charging Speed',
      type: 'checkboxes',
      options: [45, 65, 80, 100].map((watts) => ({
        id: `chg-${watts}`,
        label: `${watts} W & Above`,
        count: countBy((id) => (capabilitiesMap.get(id)?.chargingWatts || 0) >= watts),
        checked: filters.minCharging === watts,
        onToggle: () =>
          onChange({
            ...filters,
            minCharging: filters.minCharging === watts ? null : watts,
          }),
      })),
    },
    {
      key: 'connectivity',
      title: 'Connectivity & Features',
      type: 'checkboxes',
      options: [
        {
          id: 'feat-5g',
          label: '5G Support',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.has5G)),
          checked: filters.features.includes('5g'),
          onToggle: () => toggleFeature('5g'),
        },
        {
          id: 'feat-wireless',
          label: 'Wireless / MagSafe Charging',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasWirelessCharging)),
          checked: filters.features.includes('wireless'),
          onToggle: () => toggleFeature('wireless'),
        },
        {
          id: 'feat-ip68',
          label: 'Water Resistant (IP67 / IP68)',
          count: countBy((id) => Boolean(capabilitiesMap.get(id)?.hasIp68)),
          checked: filters.features.includes('ip68'),
          onToggle: () => toggleFeature('ip68'),
        },
      ],
    },
  ];

  const fq = filterSearch.trim().toLowerCase();

  const visibleSections = useMemo(() => {
    if (!fq) return sections;
    return sections.filter((sec) => {
      if (sec.title.toLowerCase().includes(fq)) return true;
      if (sec.type === 'brands') {
        return visibleBrandOptions.some((b) => b.toLowerCase().includes(fq));
      }
      if (sec.options) {
        return sec.options.some((opt) => opt.label.toLowerCase().includes(fq));
      }
      return false;
    });
  }, [fq, sections]);

  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (activeQuery) {
    activeChips.push({
      label: `Search: "${activeQuery}"`,
      onRemove: () => onClearQuery?.(),
    });
  }
  if (filters.category !== 'all') {
    activeChips.push({
      label: filters.category === 'smartphone' ? 'Smartphones' : 'Accessories',
      onRemove: () => onChange({ ...filters, category: 'all', accessoryType: 'all' }),
    });
  }
  if (filters.accessoryType !== 'all') {
    activeChips.push({
      label: filters.accessoryType,
      onRemove: () => onChange({ ...filters, accessoryType: 'all' }),
    });
  }
  filters.selectedBrands.forEach((b) =>
    activeChips.push({
      label: b,
      onRemove: () => toggleBrand(b),
    })
  );
  if (filters.minPrice !== null || filters.maxPrice !== null) {
    activeChips.push({
      label: `₹${(filters.minPrice ?? 0).toLocaleString('en-IN')} – ${
        filters.maxPrice ? `₹${filters.maxPrice.toLocaleString('en-IN')}` : 'Max'
      }`,
      onRemove: () => onChange({ ...filters, minPrice: null, maxPrice: null }),
    });
  }
  if (filters.inStockOnly) {
    activeChips.push({
      label: 'In Stock Only',
      onRemove: () => onChange({ ...filters, inStockOnly: false }),
    });
  }
  if (filters.minRam !== null) {
    activeChips.push({
      label: `${filters.minRam}GB+ RAM`,
      onRemove: () => onChange({ ...filters, minRam: null }),
    });
  }
  if (filters.minStorage !== null) {
    activeChips.push({
      label: `${filters.minStorage}GB+ Storage`,
      onRemove: () => onChange({ ...filters, minStorage: null }),
    });
  }
  if (filters.minBattery !== null) {
    activeChips.push({
      label: `${filters.minBattery}mAh+`,
      onRemove: () => onChange({ ...filters, minBattery: null }),
    });
  }
  if (filters.minCharging !== null) {
    activeChips.push({
      label: `${filters.minCharging}W+ Charge`,
      onRemove: () => onChange({ ...filters, minCharging: null }),
    });
  }
  if (filters.minCamera !== null) {
    activeChips.push({
      label: `${filters.minCamera}MP+ Cam`,
      onRemove: () => onChange({ ...filters, minCamera: null }),
    });
  }
  filters.features.forEach((f) =>
    activeChips.push({
      label: f.toUpperCase(),
      onRemove: () => toggleFeature(f),
    })
  );

  return (
    <div className="glass-card rounded-2xl overflow-hidden divide-y divide-white/15">
      {/* Top Header + Search For Filters */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-white text-base">
            <Filter className="w-4 h-4 text-brand-orange" />
            <span>Filters</span>
          </div>
          {activeChips.length > 0 && (
            <button
              type="button"
              onClick={onResetAll}
              className="text-xs font-bold text-brand-orange hover:underline inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              Clear All
            </button>
          )}
        </div>

        {/* Search For Filters Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-300 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={filterSearch}
            onChange={(e) => setFilterSearch(e.target.value)}
            placeholder="Search For Filters"
            aria-label="Search For Filters"
            className="w-full h-9 pl-8 pr-3 rounded-xl glass-input text-xs"
          />
        </div>

        {/* Active Filters Summary / Prompt */}
        {activeChips.length === 0 ? (
          <p className="text-xs text-slate-300 text-center py-2">
            Search for filters or apply some filters from below
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-orange/25 border border-orange-300/40 text-white text-[11px] font-semibold hover:bg-brand-orange transition-colors"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Collapsible Filter Sections */}
      {visibleSections.map((sec) => {
        const isOpen = fq ? true : openSections[sec.key] ?? false;

        return (
          <div key={sec.key} className="bg-white/[0.02]">
            <button
              type="button"
              onClick={() => toggleSection(sec.key)}
              aria-expanded={isOpen}
              className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/[0.06] transition-colors"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                {sec.title}
              </span>
              {isOpen ? (
                <ChevronUp className="w-4 h-4 text-slate-300" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-300" />
              )}
            </button>

            {isOpen && (
              <div className="px-4 pb-3.5 pt-1 space-y-2">
                {sec.type === 'price' && (
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Minimum Price"
                      value={filters.minPrice ?? ''}
                      onChange={(e) =>
                        onChange({
                          ...filters,
                          minPrice: e.target.value ? Number(e.target.value) : null,
                        })
                      }
                      className="flex-1 h-9 px-2.5 rounded-xl glass-input text-xs font-semibold"
                    >
                      <option value="" className="bg-[#0b192c] text-white">
                        Min
                      </option>
                      {MIN_PRICE_OPTIONS.map((val) => (
                        <option key={val} value={val} className="bg-[#0b192c] text-white">
                          ₹{val.toLocaleString('en-IN')}
                        </option>
                      ))}
                    </select>
                    <span className="text-xs text-slate-300 font-semibold">to</span>
                    <select
                      aria-label="Maximum Price"
                      value={filters.maxPrice ?? ''}
                      onChange={(e) =>
                        onChange({
                          ...filters,
                          maxPrice: e.target.value ? Number(e.target.value) : null,
                        })
                      }
                      className="flex-1 h-9 px-2.5 rounded-xl glass-input text-xs font-semibold"
                    >
                      <option value="" className="bg-[#0b192c] text-white">
                        Max
                      </option>
                      {MAX_PRICE_OPTIONS.map((val) => (
                        <option key={val} value={val} className="bg-[#0b192c] text-white">
                          ₹{val.toLocaleString('en-IN')}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {sec.type === 'brands' && (
                  <div className="space-y-2">
                    <input
                      type="search"
                      value={brandSearch}
                      onChange={(e) => setBrandSearch(e.target.value)}
                      placeholder="Search Brands"
                      aria-label="Search Brands"
                      className="w-full h-8 px-3 rounded-lg glass-input text-xs"
                    />
                    <div className="max-h-48 overflow-y-auto pr-1 space-y-1">
                      {filteredBrandList.map((brandName) => {
                        const checked = filters.selectedBrands.includes(brandName);
                        return (
                          <label
                            key={brandName}
                            className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.08] cursor-pointer text-xs"
                          >
                            <span className="flex items-center gap-2 text-slate-100">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleBrand(brandName)}
                                className="rounded border-white/30 bg-white/10 text-brand-orange focus:ring-brand-orange accent-[#ff6b00]"
                              />
                              <span className={checked ? 'font-bold text-white' : ''}>
                                {brandName}
                              </span>
                            </span>
                            <span className="text-[11px] text-slate-300 font-medium">
                              {brandCounts[brandName] || 0}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {sec.type === 'checkboxes' && sec.options && (
                  <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
                    {sec.options
                      .filter(
                        (opt) =>
                          !fq ||
                          sec.title.toLowerCase().includes(fq) ||
                          opt.label.toLowerCase().includes(fq)
                      )
                      .map((opt) => (
                        <label
                          key={opt.id}
                          className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.08] cursor-pointer text-xs"
                        >
                          <span className="flex items-center gap-2 text-slate-100">
                            <input
                              type="checkbox"
                              checked={opt.checked}
                              onChange={opt.onToggle}
                              className="rounded border-white/30 bg-white/10 text-brand-orange focus:ring-brand-orange accent-[#ff6b00]"
                            />
                            <span className={opt.checked ? 'font-bold text-white' : ''}>
                              {opt.label}
                            </span>
                          </span>
                          <span className="text-[11px] text-slate-300 font-medium">
                            {opt.count}
                          </span>
                        </label>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
