import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
  ChevronRight,
  ShieldCheck,
  Truck,
  Sparkles,
} from 'lucide-react';
import { OneMobileLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';

const PRIMARY_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Mobiles', to: '/products?category=smartphone' },
  { label: 'Apple', to: '/brand/apple' },
  { label: 'Samsung', to: '/brand/samsung' },
  { label: 'Vivo', to: '/brand/vivo' },
  { label: 'OPPO', to: '/brand/oppo' },
  { label: 'Realme', to: '/brand/realme' },
  { label: 'Redmi', to: '/brand/redmi' },
  { label: 'Accessories', to: '/products?category=accessory' },
  { label: 'Contact Us', to: '/contact' },
];

const SECONDARY_CATEGORY_LINKS = [
  { label: 'All Brands', to: '/brands' },
  { label: '5G Smartphones', to: '/products?category=smartphone&sort=newest' },
  { label: 'Flagship Phones', to: '/products?category=smartphone&price=above-30000' },
  { label: 'Budget Mobiles', to: '/products?category=smartphone&price=under-10000' },
  { label: 'Earbuds & Audio', to: '/products?category=accessory&accessoryType=Earbuds' },
  { label: 'Bluetooth Headphones', to: '/products?category=accessory&accessoryType=Bluetooth%20Headphones' },
  { label: 'Smart Watches', to: '/products?category=accessory&accessoryType=Smart%20Watches' },
  { label: 'Chargers & Power Banks', to: '/products?category=accessory&accessoryType=Chargers' },
  { label: 'Covers & Screen Guards', to: '/products?category=accessory&accessoryType=Mobile%20Covers' },
  { label: 'Speakers', to: '/products?category=accessory&accessoryType=Speakers' },
];

function isNavTargetActive(targetTo: string, pathname: string, search: string): boolean {
  const [targetPath, targetQuery] = targetTo.split('?');
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const cleanTarget = targetPath.replace(/\/+$/, '') || '/';

  if (cleanTarget === '/') {
    return cleanPath === '/';
  }

  if (cleanPath.toLowerCase() !== cleanTarget.toLowerCase()) {
    return false;
  }

  if (!targetQuery) {
    return true;
  }

  const currentParams = new URLSearchParams(search);
  const targetParams = new URLSearchParams(targetQuery);
  for (const [key, val] of targetParams.entries()) {
    if (currentParams.get(key) !== val) {
      return false;
    }
  }
  return true;
}

export const Header: React.FC = () => {
  const { cartCount, wishlistCount, setAccountOpen } = useStore();
  const { pathname, search } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);
  const navigate = useNavigate();

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.accessoryType && p.accessoryType.toLowerCase().includes(q)) ||
        p.ram.toLowerCase().includes(q) ||
        p.storage.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  const showSearchDropdown = searchFocused && searchQuery.trim().length > 0;

  const renderSearchDropdown = () => {
    if (!showSearchDropdown) return null;
    return (
      <div className="absolute left-0 right-0 top-12 bg-[#071529] border border-white/25 rounded-2xl overflow-hidden z-[60] shadow-[0_24px_60px_rgba(0,0,0,0.92)]">
        {quickResults.length > 0 ? (
          <div className="divide-y divide-white/10">
            {quickResults.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                onMouseDown={(e) => {
                  e.preventDefault();
                  setSearchFocused(false);
                  navigate(`/product/${product.slug}`);
                }}
                onClick={() => setSearchFocused(false)}
                className="flex items-center gap-3 px-4 py-2.5 bg-[#071529] hover:bg-[#102749] transition-colors"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-10 h-10 object-contain rounded-lg bg-white p-1 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white truncate">
                    {product.name}
                  </p>
                  <p className="text-xs text-slate-300 truncate">
                    {product.brand} • {product.ram} / {product.storage}
                  </p>
                </div>
                <span className="text-sm font-bold text-brand-orange shrink-0">
                  {formatPrice(product.sellingPrice)}
                </span>
              </Link>
            ))}
            <button
              type="button"
              onMouseDown={handleSearchSubmit}
              className="w-full px-4 py-2.5 text-xs font-bold text-white bg-[#0d213f] hover:bg-brand-orange transition-colors flex items-center justify-center gap-1"
            >
              <span>View all results for &ldquo;{searchQuery}&rdquo;</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="px-4 py-5 text-center text-sm text-slate-300 bg-[#071529]">
            No matching products found for &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
      </div>
    );
  };

  return (
    <>
    <header className="sticky top-0 z-50 bg-[#091d3e] border-b border-[#1f3e6e] shadow-[0_8px_24px_rgba(2,8,22,0.45)]">
      {/* Top Utility Bar */}
      <div className="bg-[#061329] text-slate-100 text-xs border-b border-[#18325c]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span className="truncate">100% Genuine Sealed-Box Products</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Truck className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>Free Insured Delivery Above ₹1,999</span>
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/about" className="hover:text-brand-orange transition-colors hidden sm:inline">
              About Store
            </Link>
            <Link to="/contact" className="hover:text-brand-orange transition-colors">
              Store Support
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-5">
          {/* Mobile Menu Button + Logo */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 sm:p-2 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors shrink-0"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <OneMobileLogo variant="light" size="md" />
          </div>

          {/* Search Bar (Desktop & Tablet) */}
          <div className="hidden md:block flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search smartphones, Motorola, Apple, Samsung, earbuds..."
                aria-label="Search products"
                className="w-full h-11 pl-4 pr-12 rounded-xl bg-[#091c38]/90 border border-white/25 text-white placeholder:text-slate-300 text-sm focus:outline-none focus:bg-[#071529] focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30 transition-all"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-1.5 top-1.5 h-8 w-9 rounded-lg bg-brand-orange/90 text-white flex items-center justify-center hover:bg-brand-orange transition-colors shadow-sm"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {renderSearchDropdown()}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors"
              aria-label="My Account"
            >
              <User className="w-5 h-5" />
              <span className="hidden xl:inline text-xs font-semibold">My Account</span>
            </button>

            <Link
              to="/wishlist"
              className="relative flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              <span className="hidden xl:inline text-xs font-semibold">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 xl:static xl:ml-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-brand-orange text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-brand-orange/90 border border-pink-300/40 text-white hover:bg-brand-orange transition-colors shadow-lg shadow-brand-orange/25"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline text-xs font-bold">Cart</span>
              <span className="min-w-[18px] h-[18px] sm:min-w-[20px] sm:h-5 px-1 sm:px-1.5 rounded-full bg-navy-950/80 text-white text-[10px] sm:text-[11px] font-extrabold flex items-center justify-center ring-1 ring-white/30">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-3 pb-3 relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search mobiles, brands, accessories..."
              aria-label="Search products mobile"
              className="w-full h-10 pl-3.5 pr-11 rounded-xl bg-[#091c38]/90 border border-white/25 text-white placeholder:text-slate-300 text-sm focus:outline-none focus:bg-[#071529] focus:border-brand-orange"
            />
            <button
              type="submit"
              aria-label="Submit search mobile"
              className="absolute right-1.5 top-1.5 h-7 w-8 rounded-lg bg-brand-orange text-white flex items-center justify-center"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </form>
          {renderSearchDropdown()}
        </div>
      </div>

      {/* Primary Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="hidden lg:block bg-white/[0.04] border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <ul className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active = isNavTargetActive(item.to, pathname, search);
              return (
                <li key={item.label} className="shrink-0">
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center px-3.5 py-2.5 text-[13px] transition-colors border-b-2 ${
                      active
                        ? 'border-brand-orange text-brand-orange bg-white/[0.06] font-bold'
                        : 'border-transparent font-semibold text-slate-100 hover:text-brand-orange hover:border-brand-orange/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            to="/products?sort=best-selling"
            aria-current={
              isNavTargetActive('/products?sort=best-selling', pathname, search) ? 'page' : undefined
            }
            className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-bold transition-colors pl-4 py-2.5 border-b-2 ${
              isNavTargetActive('/products?sort=best-selling', pathname, search)
                ? 'border-brand-orange text-brand-orange'
                : 'border-transparent text-brand-orange hover:text-pink-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hot Deals</span>
          </Link>
        </div>
      </nav>
    </header>

    {/* Mobile Slide-Out Drawer (portaled to document.body) */}
    {mobileMenuOpen &&
      typeof document !== 'undefined' &&
      createPortal(
        <div className="fixed inset-0 z-[100] lg:hidden flex h-[100dvh]">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-[100dvh] bg-[#081936] border-r border-[#1f3e6e] shadow-2xl flex flex-col overflow-y-auto">
            <div className="p-4 border-b border-white/15 text-white flex items-center justify-between shrink-0">
              <OneMobileLogo variant="light" size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Main Menu
                </p>
                <div className="space-y-1">
                  {PRIMARY_NAV_LINKS.map((item) => {
                    const active = isNavTargetActive(item.to, pathname, search);
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors ${
                          active
                            ? 'bg-brand-orange text-white font-bold shadow-sm'
                            : 'font-semibold text-white hover:bg-white/10'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Shop Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {SECONDARY_CATEGORY_LINKS.map((cat) => {
                    const active = isNavTargetActive(cat.to, pathname, search);
                    return (
                      <Link
                        key={cat.label}
                        to={cat.to}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          active
                            ? 'bg-brand-orange border-brand-orange text-white font-bold'
                            : 'bg-white/10 border-white/15 text-slate-100 hover:bg-brand-orange hover:border-brand-orange'
                        }`}
                      >
                        {cat.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-white/15 flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountOpen(true);
                }}
                className="flex-1 py-2.5 px-3 rounded-xl bg-brand-orange text-white text-xs font-bold"
              >
                My Account
              </button>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-bold text-center"
              >
                Wishlist ({wishlistCount})
              </Link>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
