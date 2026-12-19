import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, User, Package, Heart, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

export const AccountModal: React.FC = () => {
  const { accountOpen, setAccountOpen, orders, wishlistCount, cartCount, showToast } = useStore();
  const [customerName, setCustomerName] = useState('Guest Shopper');
  const [phoneInput, setPhoneInput] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  if (!accountOpen) return null;

  const handleQuickSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    setSignedIn(true);
    showToast(`Signed in as ${customerName}`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
        onClick={() => setAccountOpen(false)}
      />
      <div className="relative w-full max-w-md glass-panel-strong rounded-3xl overflow-hidden z-10 animate-fadeInUp text-white">
        <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-brand-orange/25 border border-brand-orange flex items-center justify-center">
              <User className="w-5 h-5 text-brand-orange" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base">My Account</h2>
              <p className="text-xs text-slate-300">MADNI MOBILE Member Hub</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            aria-label="Close account modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {!signedIn ? (
            <form onSubmit={handleQuickSignIn} className="space-y-3 glass-panel p-4 rounded-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                Quick Demo Sign-In
              </p>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Name"
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
              />
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Mobile Number (for order updates)"
                required
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-brand-orange text-white text-xs font-bold hover:bg-brand-orangeHover transition-colors"
              >
                Continue
              </button>
            </form>
          ) : (
            <div className="flex items-center justify-between bg-emerald-500/15 border border-emerald-400/35 p-3.5 rounded-2xl">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-sm font-bold text-white">{customerName}</p>
                  <p className="text-xs text-slate-300">{phoneInput}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSignedIn(false)}
                className="text-xs font-semibold text-orange-300 hover:underline"
              >
                Switch
              </button>
            </div>
          )}

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/wishlist"
              onClick={() => setAccountOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-2xl glass-panel hover:border-brand-orange transition-colors"
            >
              <Heart className="w-4 h-4 text-rose-400" />
              <div>
                <p className="text-xs font-bold text-white">Wishlist</p>
                <p className="text-[11px] text-slate-300">{wishlistCount} saved</p>
              </div>
            </Link>
            <Link
              to="/cart"
              onClick={() => setAccountOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-2xl glass-panel hover:border-brand-orange transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-brand-orange" />
              <div>
                <p className="text-xs font-bold text-white">Cart</p>
                <p className="text-[11px] text-slate-300">{cartCount} items</p>
              </div>
            </Link>
          </div>

          {/* Local Demo Orders */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5 flex items-center gap-1.5">
              <Package className="w-4 h-4 text-brand-orange" />
              <span>Recent Orders ({orders.length})</span>
            </h3>
            {orders.length === 0 ? (
              <p className="text-xs text-slate-300 glass-panel p-3.5 rounded-2xl">
                No orders placed yet in this browser session.
              </p>
            ) : (
              <div className="space-y-2.5">
                {orders.slice(0, 3).map((ord) => (
                  <div
                    key={ord.orderId}
                    className="p-3 rounded-2xl glass-panel text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between font-bold text-white">
                      <span>{ord.orderId}</span>
                      <span className="text-brand-orange">{formatPrice(ord.total)}</span>
                    </div>
                    <p className="text-slate-300">
                      {ord.items.length} item(s) • {ord.paymentMethod}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
