import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { NotFoundPage } from './NotFoundPage';
import { ALL_PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const matchedProduct = useMemo(
    () => ALL_PRODUCTS.find((p) => p.slug === slug),
    [slug]
  );

  const product = matchedProduct || ALL_PRODUCTS[0];

  const galleryViews = useMemo(() => {
    const views: { id: string; label: string; src: string; zoomClass: string }[] = [
      { id: 'main', label: 'Primary View', src: product.images[0], zoomClass: 'scale-100' },
    ];
    if (product.images[1]) {
      views.push({
        id: 'angle-2',
        label: 'Alternate Angle',
        src: product.images[1],
        zoomClass: 'scale-100',
      });
    } else {
      views.push({
        id: 'detail-zoom',
        label: 'Detail Close-Up',
        src: product.images[0],
        zoomClass: 'scale-125',
      });
    }
    views.push({
      id: 'studio-inspect',
      label: 'Camera & Finish',
      src: product.images[0],
      zoomClass: 'scale-150 origin-top',
    });
    return views;
  }, [product]);

  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id || 'default');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveViewIndex(0);
    setSelectedVariantId(product.variants[0]?.id || 'default');
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);
  }, [product]);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];
  const activePrice = activeVariant?.sellingPrice ?? product.sellingPrice;
  const activeOriginal = activeVariant?.originalPrice ?? product.originalPrice;
  const discount = getDiscountPercent(activeOriginal, activePrice);
  const wishlisted = isInWishlist(product.id);

  const relatedProducts = useMemo(() => {
    return ALL_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.brand === product.brand || p.category === product.category)
    ).slice(0, 4);
  }, [product]);

  const displayProductName = product.name
    .toLowerCase()
    .startsWith(product.brand.toLowerCase())
    ? product.name
    : `${product.brand} ${product.name}`;

  const whatsappUrl = buildProductWhatsAppUrl({
    productName: displayProductName,
    variantLabel: activeVariant?.label,
    colorName: selectedColor,
    price: activePrice,
    quantity,
  });

  const handleAddToCart = () => {
    addToCart(product, activeVariant?.id, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, activeVariant?.id, selectedColor, quantity);
    navigate('/checkout');
  };

  const activeView = galleryViews[activeViewIndex] || galleryViews[0];

  if (!matchedProduct) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <PageHead
        title={`${product.name} (${activeVariant?.label || product.storage})`}
        description={product.description}
      />

      {/* Breadcrumbs */}
      <nav className="text-xs text-slate-300 mb-6 flex flex-wrap items-center gap-1.5">
        <Link to="/" className="hover:text-brand-orange">Home</Link>
        <span>/</span>
        <Link
          to={`/products?category=${product.category}`}
          className="hover:text-brand-orange capitalize"
        >
          {product.category === 'smartphone' ? 'Smartphones' : 'Accessories'}
        </Link>
        <span>/</span>
        <span className="text-white font-semibold">{product.name}</span>
      </nav>

      {/* Main Frosted Glass Product Panel */}
      <div className="glass-panel-strong rounded-3xl p-5 sm:p-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Multi-Image Gallery */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative glass-product-stage rounded-2xl h-80 sm:h-[420px] flex items-center justify-center p-6 overflow-hidden">
              {discount > 0 && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-brand-orange text-white text-xs font-extrabold shadow-sm">
                  Save {discount}%
                </span>
              )}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-sm transition-all ${
                  wishlisted
                    ? 'bg-rose-500 text-white'
                    : 'bg-navy-900/15 text-navy-900 hover:text-rose-500 hover:bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>

              <img
                src={activeView.src}
                alt={`${product.name} - ${activeView.label}`}
                className={`max-h-full max-w-full object-contain transition-transform duration-300 ${activeView.zoomClass}`}
              />

              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-navy-900/85 backdrop-blur-md text-[11px] font-semibold text-white">
                <ZoomIn className="w-3.5 h-3.5 text-brand-orange" />
                {activeView.label}
              </span>
            </div>

            {/* Thumbnail Selector */}
            <div className="grid grid-cols-3 gap-3">
              {galleryViews.map((view, idx) => (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveViewIndex(idx)}
                  className={`rounded-2xl border p-2 glass-card flex flex-col items-center gap-1.5 transition-all ${
                    activeViewIndex === idx
                      ? 'border-brand-orange ring-2 ring-brand-orange/35'
                      : 'border-white/15 hover:border-white/40'
                  }`}
                >
                  <div className="h-16 w-full glass-product-stage rounded-xl p-1 flex items-center justify-center overflow-hidden">
                    <img
                      src={view.src}
                      alt={view.label}
                      className={`max-h-full max-w-full object-contain ${view.zoomClass}`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-white truncate w-full text-center">
                    {view.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Configuration & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="px-2.5 py-1 rounded-md bg-brand-orange/25 border border-brand-orange/40 text-orange-200 text-xs font-bold uppercase tracking-wider">
                  {product.brand}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-400/15 border border-amber-300/30 text-amber-300 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)} ({product.reviewsCount} Reviews)
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-400/15 border border-emerald-300/30 text-emerald-300 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {product.stockLabel}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                {product.name}
              </h1>
              <p className="text-sm text-slate-200 mt-2 leading-relaxed">{product.description}</p>
            </div>

            {/* Price Block */}
            <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="font-display font-extrabold text-3xl text-white">
                  {formatPrice(activePrice)}
                </span>
                {activeOriginal > activePrice && (
                  <>
                    <span className="text-base text-slate-400 line-through font-medium">
                      {formatPrice(activeOriginal)}
                    </span>
                    <span className="text-sm font-extrabold text-emerald-400">
                      You save {formatPrice(activeOriginal - activePrice)} ({discount}% off)
                    </span>
                  </>
                )}
              </div>
              <span className="text-xs text-slate-300">Inclusive of all taxes (Sample Price)</span>
            </div>

            {/* Color Selection */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                Color: <span className="text-white">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                        active
                          ? 'border-brand-orange bg-brand-orange/20 text-white ring-2 ring-brand-orange/30'
                          : 'border-white/15 bg-white/[0.06] text-slate-200 hover:border-white/40'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RAM & Storage Options */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                {product.category === 'smartphone' ? 'RAM & Storage Variant' : 'Edition / Option'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const active = variant.id === activeVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`px-4 py-2.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'border-brand-orange bg-brand-orange/25 text-white shadow-sm ring-2 ring-brand-orange/25'
                          : 'border-white/15 bg-white/[0.06] text-slate-100 hover:border-brand-orange/60'
                      }`}
                    >
                      <p className="text-xs font-bold">{variant.label}</p>
                      <p className={`text-[11px] ${active ? 'text-orange-200' : 'text-slate-300'}`}>
                        {formatPrice(variant.sellingPrice)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Buttons */}
            <div className="space-y-2.5 sm:space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {/* Quantity Picker */}
                <div className="inline-flex items-center rounded-lg sm:rounded-xl glass-panel">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-9 sm:w-10 sm:h-11 flex items-center justify-center text-white hover:bg-white/15 rounded-l-lg sm:rounded-l-xl"
                  >
                    <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="w-8 sm:w-10 text-center font-bold text-xs sm:text-sm text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-9 sm:w-10 sm:h-11 flex items-center justify-center text-white hover:bg-white/15 rounded-r-lg sm:rounded-r-xl"
                  >
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 min-w-[125px] h-9 sm:h-11 px-3.5 sm:px-5 rounded-lg sm:rounded-xl glass-panel text-white font-bold text-xs sm:text-sm hover:bg-white/20 flex items-center justify-center gap-1.5 sm:gap-2 transition-colors"
                >
                  <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex-1 min-w-[115px] h-9 sm:h-11 px-3.5 sm:px-5 rounded-lg sm:rounded-xl bg-brand-orange text-white font-bold text-xs sm:text-sm hover:bg-brand-orangeHover flex items-center justify-center gap-1.5 sm:gap-2 shadow-md shadow-brand-orange/30 transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* WhatsApp Order Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-10 sm:h-12 px-4 sm:px-5 rounded-lg sm:rounded-xl bg-[#25D366]/90 hover:bg-[#25D366] border border-emerald-300/40 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>
                  Order via WhatsApp ({formatPrice(activePrice * quantity)})
                </span>
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-white/15 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span>1 Year Official Brand Warranty (Sealed Box)</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Free Insured Delivery on Orders Above ₹1,999</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Specifications Table */}
        <div className="mt-10 pt-8 border-t border-white/15">
          <h2 className="font-display font-extrabold text-xl text-white mb-4">
            Technical Specifications
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 glass-panel rounded-xl px-4 py-3"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-orange-300">
                  {spec.label}
                </span>
                <span className="text-sm font-semibold text-white sm:text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-extrabold text-2xl text-white">
            Related Products
          </h2>
          <Link
            to="/products"
            className="text-sm font-bold text-brand-orange hover:underline"
          >
            View Full Catalog
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
};
