import React from 'react';
import { PageHead } from '../components/PageHead';
import { STORE_CONFIG } from '../config/storeConfig';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageHead
        title="Terms & Conditions"
        description={`Terms and conditions for shopping at ${STORE_CONFIG.brandName}.`}
      />
      <div className="glass-panel-strong rounded-3xl p-7 sm:p-10 space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-1">
            Store Terms
          </p>
          <h1 className="font-display font-extrabold text-3xl text-white">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Editable sample terms for {STORE_CONFIG.brandName}
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-200 leading-relaxed">
          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">1. Product Pricing &amp; Availability</h2>
            <p>
              All prices, specifications, and promotional banners displayed on this storefront are
              editable sample listings. Final stock availability and pricing are confirmed upon
              order verification by {STORE_CONFIG.brandName}.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">2. Warranty &amp; Authenticity</h2>
            <p>
              All smartphones and branded accessories carry standard manufacturer warranty as per
              respective brand service center policies.
            </p>
          </section>

          <section className="space-y-1.5">
            <h2 className="font-display font-bold text-base text-white">3. Exchange &amp; Promotional Offers</h2>
            <p>
              Sample exchange, bank, and festival promotional banners require verification of device
              condition or eligible payment instruments before final billing.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
