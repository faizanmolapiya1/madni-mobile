export interface StoreOffer {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  code: string;
  disclaimer: string;
  accentColor: 'navy' | 'orange' | 'slate';
  filterPath: string;
}

export interface StoreConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  standardShippingFee: number;
  /**
   * IMPORTANT: Replace this placeholder with your real WhatsApp business number
   * in international format without '+' or spaces (e.g., "9198XXXXXXXX").
   */
  whatsappNumber: string;
  whatsappConfigured: boolean;
  contact: {
    phonePlaceholder: string;
    emailPlaceholder: string;
    addressPlaceholder: string;
    cityPlaceholder: string;
    supportHours: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
    twitter: string;
  };
  sampleOffers: StoreOffer[];
}

export const STORE_CONFIG: StoreConfig = {
  brandName: 'MADNI MOBILE',
  shortName: 'MADNI',
  tagline: 'Smartphones, Wearables & Genuine Mobile Electronics',
  heroTitle: 'Upgrade Your World with Madni Mobile',
  heroSubtitle: 'Discover the Latest Smartphones at Amazing Prices.',
  currencySymbol: '₹',
  freeShippingThreshold: 1999,
  standardShippingFee: 99,

  // Edit your WhatsApp business phone number here (country code + number, digits only)
  whatsappNumber: '910000000000',
  whatsappConfigured: false,

  contact: {
    phonePlaceholder: '+91 [Store Phone Placeholder]',
    emailPlaceholder: 'support@[your-domain].example',
    addressPlaceholder: '[Shop No., Main Tech Market Road, Landmark Placeholder]',
    cityPlaceholder: '[Your City, State - PIN Placeholder]',
    supportHours: 'Mon – Sun: 10:00 AM – 9:00 PM',
  },

  socialLinks: {
    instagram: '#social-instagram',
    facebook: '#social-facebook',
    youtube: '#social-youtube',
    twitter: '#social-x',
  },

  // Editable sample promotional banners (clearly marked as sample offers for store owner customization)
  sampleOffers: [
    {
      id: 'exclusive-mobile-deals',
      tag: 'Sample Offer • Mobiles',
      title: 'Exclusive Mobile Deals',
      subtitle: 'Sample promotional savings on flagship & 5G smartphones. Customize discount tiers here.',
      code: 'MADNI5G',
      disclaimer: 'Sample promotional banner — update terms & live pricing in storeConfig.ts',
      accentColor: 'navy',
      filterPath: '/products?category=smartphone',
    },
    {
      id: 'exchange-offers',
      tag: 'Sample Offer • Upgrade',
      title: 'Smart Exchange Offers',
      subtitle: 'Sample trade-in bonus estimate when upgrading your old smartphone in-store or online.',
      code: 'UPGRADE',
      disclaimer: 'Sample exchange offer — final value depends on device inspection',
      accentColor: 'orange',
      filterPath: '/products?sort=best-selling',
    },
    {
      id: 'bank-offers',
      tag: 'Sample Offer • EMI & Cards',
      title: 'Instant Card & EMI Offers',
      subtitle: 'Sample no-cost EMI and card discount showcase. Connect your payment partner terms.',
      code: 'EASYEMI',
      disclaimer: 'Sample offer — verify eligible banks & cards before publishing',
      accentColor: 'slate',
      filterPath: '/products?price=above-30000',
    },
    {
      id: 'festival-offers',
      tag: 'Sample Offer • Seasonal',
      title: 'Festival Tech Bonanza',
      subtitle: 'Sample festive bundle deals with protective cases and fast chargers on select phones.',
      code: 'FESTIVE',
      disclaimer: 'Sample seasonal promotion — editable validity dates',
      accentColor: 'orange',
      filterPath: '/products?sort=newest',
    },
    {
      id: 'accessories-discounts',
      tag: 'Sample Offer • Accessories',
      title: 'Accessories Combo Discounts',
      subtitle: 'Save more on TWS earbuds, GaN chargers, smartwatches & power banks with any mobile.',
      code: 'GEAR20',
      disclaimer: 'Sample combo offer — edit discount details in storeConfig.ts',
      accentColor: 'navy',
      filterPath: '/products?category=accessory',
    },
  ],
};
