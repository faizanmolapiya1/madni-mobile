import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { Product } from '../types/product';
import { useStore } from '../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, compact = false }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.sellingPrice);
  const defaultVariant = product.variants[0];
  const defaultColor = product.colors[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, defaultVariant?.id, defaultColor?.name, 1);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, defaultVariant?.id, defaultColor?.name, 1);
    navigate('/checkout');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <div
      className={`group glass-card glass-card-hover rounded-2xl hover:-translate-y-1 flex flex-col overflow-hidden p-3 ${
        compact ? 'min-w-[260px] max-w-[280px] snap-start' : 'h-full'
      }`}
    >
      {/* Crystal Frosted Product Showcase Stage */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block glass-product-stage rounded-xl pt-4 pb-4 px-4 overflow-hidden"
      >
        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-brand-orange text-white shadow-sm">
              {discount}% OFF
            </span>
          )}
          {product.shortTag && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-navy-900/90 backdrop-blur-md text-white">
              {product.shortTag}
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm backdrop-blur-md ${
            wishlisted
              ? 'bg-rose-500 text-white scale-105'
              : 'bg-navy-900/15 text-navy-900 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Image with shimmer placeholder */}
        <div className="relative h-44 sm:h-48 w-full flex items-center justify-center">
          {!imgLoaded && <div className="absolute inset-4 rounded-xl image-shimmer" />}
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            className={`max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="pt-3.5 px-1 pb-1 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
              {product.brand}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 bg-amber-400/15 border border-amber-300/25 px-1.5 py-0.5 rounded-md">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-display font-bold text-white text-base leading-snug line-clamp-2 group-hover:text-brand-orange transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 inline-flex items-center px-2.5 py-0.5 rounded-md bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold">
            {product.category === 'smartphone'
              ? `${product.ram} RAM • ${product.storage}`
              : `${product.accessoryType || 'Accessory'} • ${product.storage}`}
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {/* Pricing */}
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-display font-extrabold text-xl text-white">
              {formatPrice(product.sellingPrice)}
            </span>
            {product.originalPrice > product.sellingPrice && (
              <span className="text-xs text-slate-400 line-through font-medium">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-white/15 backdrop-blur-md border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] text-white text-[11px] font-bold whitespace-nowrap hover:bg-white/25 active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <ShoppingCart className="w-3 h-3 shrink-0" />
              <span>Add to Cart</span>
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg bg-brand-orange/85 backdrop-blur-md border border-orange-200/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_14px_rgba(255,107,0,0.28)] text-white text-[11px] font-bold whitespace-nowrap hover:bg-brand-orange active:scale-[0.98] transition-all disabled:opacity-50"
            >
              <Zap className="w-3 h-3 shrink-0" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
