import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { STORE_CONFIG } from '../config/storeConfig';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast('Enquiry received! You can also message us on WhatsApp.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <PageHead
        title="Contact Us"
        description="Get in touch with ONE MOBILE for product enquiries, store visit details, and WhatsApp order assistance."
      />

      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
          Customer Support
        </p>
        <h1 className="font-display font-extrabold text-3xl text-white">
          Contact {STORE_CONFIG.brandName}
        </h1>
        <p className="text-sm text-slate-300 mt-1">
          Store contact placeholders are configured in{' '}
          <code className="bg-white/10 border border-white/15 px-1.5 py-0.5 rounded text-pink-300">
            src/config/storeConfig.ts
          </code>.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          {[
            {
              icon: MapPin,
              title: 'Store Address (Placeholder)',
              value: `${STORE_CONFIG.contact.addressPlaceholder}, ${STORE_CONFIG.contact.cityPlaceholder}`,
            },
            {
              icon: Phone,
              title: 'Phone / WhatsApp Desk',
              value: STORE_CONFIG.contact.phonePlaceholder,
              href: `tel:+${STORE_CONFIG.whatsappNumber}`,
            },
            {
              icon: Mail,
              title: 'Support Email (Placeholder)',
              value: STORE_CONFIG.contact.emailPlaceholder,
            },
            {
              icon: Clock,
              title: 'Business Hours',
              value: STORE_CONFIG.contact.supportHours,
            },
          ].map(({ icon: Icon, title, value, href }) => (
            <div
              key={title}
              className="glass-card rounded-2xl p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-orange/20 border border-brand-orange/35 text-brand-orange flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-sm text-white">{title}</h2>
                {href ? (
                  <a
                    href={href}
                    className="text-sm text-slate-300 hover:text-brand-orange transition-colors mt-0.5 inline-block"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-sm text-slate-300 mt-0.5">{value}</p>
                )}
              </div>
            </div>
          ))}

          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-2xl bg-[#25D366]/90 hover:bg-[#25D366] border border-emerald-300/35 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Instant WhatsApp Support</span>
          </a>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 glass-panel-strong rounded-3xl p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-display font-bold text-xl text-white">
                Message Sent (Demo Form)
              </h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Thank you, {name}. For immediate response, please connect with us using the WhatsApp button.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setMessage('');
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-bold"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display font-bold text-xl text-white">
                Send Us a Message
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your contact number"
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Product / Enquiry Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about smartphone availability, variant pricing, or accessories..."
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-sm"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm shadow-lg shadow-brand-orange/25 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
