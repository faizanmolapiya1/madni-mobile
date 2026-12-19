import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS } from '../data/products';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();

  const savedProducts = useMemo(
    () => ALL_PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <PageHead title="My Wishlist" description="Your saved smartphones and electronics at Madni Mobile." />

      <div className="pb-6 border-b border-white/15">
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
          My Wishlist
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          {savedProducts.length} product(s) saved for later
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 mt-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-400/35 text-rose-400 mx-auto flex items-center justify-center">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="font-display font-bold text-xl text-white">No Saved Items Yet</h2>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Tap the heart icon on any smartphone or accessory card to save it to your wishlist.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange text-white font-bold text-sm hover:bg-brand-orangeHover transition-colors"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
