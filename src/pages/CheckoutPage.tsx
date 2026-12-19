import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, ShieldCheck, ArrowLeft } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useStore } from '../context/StoreContext';
import { ALL_PRODUCTS } from '../data/products';
import { STORE_CONFIG } from '../config/storeConfig';
import { formatPrice } from '../utils/format';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export const CheckoutPage: React.FC = () => {
  const { cart, clearCart, recordDemoOrder, showToast } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI / QR' | 'Card / NetBanking' | 'Cash on Delivery'>('UPI / QR');
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = ALL_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        const unitPrice = variant?.sellingPrice ?? product.sellingPrice;
        return {
          name: product.name,
          variantLabel: variant?.label || product.storage,
          colorName: item.colorName,
          quantity: item.quantity,
          unitPrice,
          image: product.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [cart]);

  const subtotal = detailedItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const shipping =
    subtotal === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.standardShippingFee;
  const total = subtotal + shipping;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (detailedItems.length === 0) return;

    const orderId = `MM-${Math.floor(100000 + Math.random() * 900000)}`;
    recordDemoOrder({
      orderId,
      createdAt: new Date().toISOString(),
      customerName: fullName,
      phone,
      address: `${address}, ${city} - ${pincode}`,
      paymentMethod,
      items: detailedItems.map(({ name, variantLabel, colorName, quantity, unitPrice }) => ({
        name,
        variantLabel,
        colorName,
        quantity,
        unitPrice,
      })),
      subtotal,
      shipping,
      total,
    });
    clearCart();
    setPlacedOrderId(orderId);
    showToast(`Order ${orderId} confirmed!`, 'success');
  };

  if (placedOrderId) {
    const waSummary = buildGeneralWhatsAppUrl(
      `Hello ${STORE_CONFIG.brandName}, I placed an order (${placedOrderId}) for ${formatPrice(total)}. Customer: ${fullName} (${phone}).`
    );
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14">
        <PageHead title="Order Confirmed" />
        <div className="glass-panel-strong rounded-3xl p-8 sm:p-10 text-center space-y-5 animate-fadeInUp">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
            Thank You! Order Confirmed
          </h1>
          <p className="text-sm text-slate-300">
            Your order reference is{' '}
            <span className="font-mono font-bold text-white bg-white/10 border border-white/15 px-2 py-0.5 rounded">
              {placedOrderId}
            </span>
            . This is a frontend demo order stored locally in your browser.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={waSummary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order on WhatsApp</span>
            </a>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel text-white font-bold text-sm hover:bg-brand-orange transition-colors"
            >
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <PageHead title="Checkout" description="Complete your order safely at Madni Mobile." />

      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-brand-orange mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Cart</span>
      </Link>

      <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white mb-6">
        Checkout
      </h1>

      {detailedItems.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-slate-300 text-sm">Your cart is currently empty.</p>
          <Link
            to="/products"
            className="inline-block px-5 py-2.5 rounded-xl bg-brand-orange text-white text-sm font-bold"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmitOrder} className="grid lg:grid-cols-12 gap-8">
          {/* Customer & Payment Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-white">
                1. Delivery Details
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Optional order receipt email"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Street Address *</label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat No., Building, Street, Landmark"
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">PIN Code *</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="6-digit PIN"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-white">
                2. Payment Preference (Demo Checkout)
              </h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {(['UPI / QR', 'Card / NetBanking', 'Cash on Delivery'] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-3.5 rounded-xl border text-xs font-bold text-center transition-all ${
                      paymentMethod === method
                        ? 'border-brand-orange bg-brand-orange/25 text-white ring-2 ring-brand-orange/30'
                        : 'border-white/15 bg-white/[0.05] text-slate-200 hover:border-white/35'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="glass-panel-strong rounded-2xl p-6 sticky top-28 space-y-5">
              <h2 className="font-display font-bold text-lg text-white">
                Order Items ({detailedItems.length})
              </h2>

              <div className="divide-y divide-white/10 max-h-64 overflow-y-auto pr-1">
                {detailedItems.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="py-3 flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg glass-product-stage object-contain p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{item.name}</p>
                      <p className="text-[11px] text-slate-300">
                        {item.variantLabel} • {item.colorName} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-white shrink-0">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/15 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Delivery</span>
                  <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-display font-extrabold text-xl text-white pt-2 border-t border-white/15">
                  <span>Total Payable</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs sm:text-sm shadow-lg shadow-brand-orange/25 transition-all"
              >
                Place Order ({formatPrice(total)})
              </button>

              <p className="text-[11px] text-slate-300 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-orange" />
                <span>Demo store checkout — no real payment is charged</span>
              </p>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
