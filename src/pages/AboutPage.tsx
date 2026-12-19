import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Smartphone, Award, MessageCircle, ArrowRight } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { STORE_CONFIG } from '../config/storeConfig';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageHead
        title="About Us"
        description="Learn about MADNI MOBILE — your trusted store for genuine smartphones and mobile electronics."
      />

      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="glass-panel-strong rounded-3xl p-8 sm:p-12 text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-2">
            Our Story
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Trusted Smartphones &amp; Electronics Experience at {STORE_CONFIG.brandName}
          </h1>
          <p className="text-slate-200 text-base sm:text-lg mt-4 max-w-2xl leading-relaxed">
            Built for Indian smartphone buyers who value genuine sealed-box products, honest pricing,
            hands-on advice, and instant WhatsApp support.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: '100% Authentic Devices',
              text: 'Every smartphone and accessory is sourced with official brand warranty and verifiable serial numbers.',
            },
            {
              icon: Smartphone,
              title: 'Curated Multi-Brand Catalog',
              text: 'Explore top flagships and value 5G phones across Apple, Samsung, Vivo, OPPO, Realme, Redmi, OnePlus, and Motorola.',
            },
            {
              icon: Award,
              title: 'Customer-First Guidance',
              text: 'Need help choosing between camera flagships or 5G battery champions? Reach us directly via WhatsApp.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-card rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-brand-orange/20 border border-brand-orange/35 text-brand-orange flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-lg text-white">{title}</h2>
              <p className="text-sm text-slate-300 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <div className="glass-panel-strong rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
              Ready to Upgrade Your Smartphone?
            </h2>
            <p className="text-sm text-slate-300">
              Browse our latest launches or message our team directly on WhatsApp for quick stock checks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm"
            >
              <span>Shop Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
