import React from 'react';
import { PageHead } from '../components/PageHead';
import { STORE_CONFIG } from '../config/storeConfig';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHead
        title="Privacy Policy"
        description={`Privacy policy for ${STORE_CONFIG.brandName} storefront.`}
      />
      <div className="glass-panel-strong rounded-3xl p-7 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
            Legal Information
          </p>
          <h1 className="font-display font-extrabold text-3xl text-white">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Editable sample policy for {STORE_CONFIG.brandName}
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-200 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">1. Information We Collect</h2>
            <p>
              When you browse {STORE_CONFIG.brandName}, your shopping cart, wishlist items, and
              sample checkout history are stored locally in your browser via{' '}
              <code className="bg-white/10 px-1.5 py-0.5 rounded">localStorage</code>.
              Contact details entered in enquiry or checkout forms are used solely to prepare your
              order request.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">2. WhatsApp Order Requests</h2>
            <p>
              Clicking &ldquo;Order via WhatsApp&rdquo; opens WhatsApp with a pre-filled message containing
              the selected product name, variant, price, and quantity. You review and send that message
              directly from your device.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">3. Data Security &amp; Contact</h2>
            <p>
              For privacy questions or store policy updates, reach us at{' '}
              <strong className="text-orange-300">{STORE_CONFIG.contact.emailPlaceholder}</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
