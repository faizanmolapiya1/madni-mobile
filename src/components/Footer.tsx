import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  ShieldCheck,
} from 'lucide-react';
import { OneMobileLogo } from './BrandLogo';
import { STORE_CONFIG } from '../config/storeConfig';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#081730] text-slate-200 border-t border-[#1d3b6a] mt-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <OneMobileLogo variant="light" size="md" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {STORE_CONFIG.brandName} is your trusted destination for genuine smartphones,
              5G flagships, wearables, and authentic mobile accessories. Enjoy transparent pricing,
              expert guidance, and instant WhatsApp order assistance.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel text-xs text-slate-100">
              <ShieldCheck className="w-4 h-4 text-brand-orange" />
              <span>100% Genuine Brand Warranty Products</span>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { icon: Instagram, label: 'Instagram', href: STORE_CONFIG.socialLinks.instagram },
                { icon: Facebook, label: 'Facebook', href: STORE_CONFIG.socialLinks.facebook },
                { icon: Youtube, label: 'YouTube', href: STORE_CONFIG.socialLinks.youtube },
                { icon: Twitter, label: 'X', href: STORE_CONFIG.socialLinks.twitter },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-slate-200 hover:bg-brand-orange hover:border-brand-orange hover:text-white transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Mobiles', to: '/products?category=smartphone' },
                { label: 'Brand Collections', to: '/brands' },
                { label: 'Accessories', to: '/products?category=accessory' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Apple iPhones', to: '/brand/apple' },
                { label: 'Samsung Galaxy', to: '/brand/samsung' },
                { label: 'Flagship Above ₹30,000', to: '/products?price=above-30000' },
                { label: 'Smart Watches', to: '/products?category=accessory&accessoryType=Smart%20Watches' },
                { label: 'Wireless Earbuds', to: '/products?category=accessory&accessoryType=Earbuds' },
                { label: 'Chargers & Power Banks', to: '/products?category=accessory&accessoryType=Chargers' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support & Contact Placeholders */}
          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm mb-5">
              {[
                { label: 'My Wishlist', to: '/wishlist' },
                { label: 'Shopping Cart', to: '/cart' },
                { label: 'Checkout', to: '/checkout' },
                { label: 'Privacy Policy', to: '/privacy-policy' },
                { label: 'Terms & Conditions', to: '/terms' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-brand-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-xs text-slate-300 border-t border-white/15 pt-4">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>
                  {STORE_CONFIG.contact.addressPlaceholder}, {STORE_CONFIG.contact.cityPlaceholder}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a
                  href={`tel:+${STORE_CONFIG.whatsappNumber}`}
                  className="hover:text-brand-orange transition-colors"
                >
                  {STORE_CONFIG.contact.phonePlaceholder}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{STORE_CONFIG.contact.emailPlaceholder}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{STORE_CONFIG.contact.supportHours}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} <strong className="text-white">{STORE_CONFIG.brandName}</strong>. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
