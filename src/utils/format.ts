import { STORE_CONFIG } from '../config/storeConfig';
import { PriceRangeKey } from '../types/product';

export function formatPrice(amount: number): string {
  return `${STORE_CONFIG.currencySymbol}${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(originalPrice: number, sellingPrice: number): number {
  if (originalPrice <= 0 || sellingPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

export const PRICE_RANGES: {
  key: PriceRangeKey;
  label: string;
  sublabel: string;
  min: number;
  max: number;
}[] = [
  { key: 'under-10000', label: 'Under ₹10,000', sublabel: 'Essential 4G & 5G', min: 0, max: 9999 },
  { key: '10000-15000', label: '₹10,000 – ₹15,000', sublabel: 'Value 5G All-Rounders', min: 10000, max: 15000 },
  { key: '15000-20000', label: '₹15,000 – ₹20,000', sublabel: 'AMOLED & Fast Charge', min: 15000, max: 20000 },
  { key: '20000-30000', label: '₹20,000 – ₹30,000', sublabel: 'Pro Camera & Gaming', min: 20000, max: 30000 },
  { key: 'above-30000', label: 'Above ₹30,000', sublabel: 'Flagship Experience', min: 30001, max: Infinity },
];

export function matchesPriceRange(price: number, key: PriceRangeKey): boolean {
  if (key === 'all') return true;
  const range = PRICE_RANGES.find((r) => r.key === key);
  if (!range) return true;
  return price >= range.min && price <= range.max;
}
