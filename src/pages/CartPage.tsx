import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, ShieldCheck } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatPrice } from '../utils/format';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, clearCart } = useStore();

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        const unitPrice = variant?.sellingPrice ?? product.sellingPrice;
        const unitOriginal = variant?.originalPrice ?? product.originalPrice;
        return {
          ...item,
          product,
          variantLabel: variant?.label || product.storage,
          unitPrice,
          unitOriginal,
          lineTotal: unitPrice * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [cart]);

  const subtotal = detailedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalSavings = detailedItems.reduce(
    (sum, item) => sum + Math.max(0, item.unitOriginal - item.unitPrice) * item.quantity,
    0
  );
  const shipping =
    subtotal === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardShippingFee;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <PageHead
        title="Shopping Cart"
        description="Review your selected smartphones and accessories in your Madni Mobile shopping cart."
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Shopping Cart
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            {detailedItems.reduce((s, i) => s + i.quantity, 0)} item(s) saved in your cart
          </p>
        </div>
        {detailedItems.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-bold text-rose-400 hover:underline"
          >
            Clear Cart
          </button>
        )}
      </div>

      {detailedItems.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 mt-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-brand-orange/20 border border-brand-orange/35 mx-auto flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-brand-orange" />
          </div>
          <h2 className="font-display font-bold text-xl text-white">Your Cart is Empty</h2>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Explore our latest 5G smartphones, flagships, and genuine accessories to get started.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange text-white font-bold text-sm hover:bg-brand-orangeHover"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 mt-8">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {detailedItems.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}-${item.colorName}`}
                className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <Link
                  to={`/product/${item.product.slug}`}
                  className="w-24 h-24 rounded-xl glass-product-stage p-2 flex items-center justify-center shrink-0"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-orange-300">
                    {item.product.brand}
                  </p>
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="font-display font-bold text-base sm:text-lg text-white hover:text-brand-orange transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Variant: <strong className="text-white">{item.variantLabel}</strong> • Color:{' '}
                    <strong className="text-white">{item.colorName}</strong>
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center rounded-xl glass-panel">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.variantId,
                            item.colorName,
                            item.quantity - 1
                          )
                        }
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/15 rounded-l-xl"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            item.variantId,
                            item.colorName,
                            item.quantity + 1
                          )
                        }
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/15 rounded-r-xl"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.productId, item.variantId, item.colorName)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-400 hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <p className="font-display font-extrabold text-lg text-white">
                    {formatPrice(item.lineTotal)}
                  </p>
                  <p className="text-xs text-slate-300">
                    {formatPrice(item.unitPrice)} each
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4">
            <div className="glass-panel-strong rounded-2xl p-6 sticky top-28 space-y-5">
              <h2 className="font-display font-extrabold text-xl text-white">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm border-b border-white/15 pb-4">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-semibold text-white">{formatPrice(subtotal)}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Total Discount Savings</span>
                    <span className="font-bold">−{formatPrice(totalSavings)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-300">
                  <span>Insured Delivery</span>
                  <span className="font-semibold text-white">
                    {shipping === 0 ? (
                      <span className="text-emerald-400 font-bold">FREE</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="font-display font-bold text-base text-white">Total</span>
                <span className="font-display font-extrabold text-2xl text-white">
                  {formatPrice(total)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="w-full py-2.5 sm:py-3.5 px-4 sm:px-5 rounded-lg sm:rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/25 transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/products"
                className="block w-full text-center text-xs font-bold text-slate-300 hover:text-brand-orange"
              >
                Continue Shopping
              </Link>

              <div className="pt-3 border-t border-white/15 flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
                <span>100% genuine warranty &amp; safe checkout</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
