export type ProductCategory = 'smartphone' | 'accessory';

export type BrandName =
  | 'Apple'
  | 'Samsung'
  | 'Vivo'
  | 'OPPO'
  | 'Realme'
  | 'Redmi'
  | 'Xiaomi'
  | 'OnePlus'
  | 'Motorola'
  | 'iQOO'
  | 'POCO'
  | 'Nothing'
  | 'Google'
  | 'Infinix'
  | 'TECNO'
  | 'Lava'
  | 'Honor'
  | 'Nokia'
  | 'OneGear'
  | 'SoundCore'
  | 'AnkerPro'
  | 'ArmorCase';

export type AccessoryType =
  | 'Earbuds'
  | 'Bluetooth Headphones'
  | 'Smart Watches'
  | 'Chargers'
  | 'Power Banks'
  | 'Mobile Covers'
  | 'Screen Protectors'
  | 'Speakers';

export interface ProductVariant {
  id: string;
  label: string; // e.g., "8GB / 256GB" or "65W GaN"
  ram?: string;
  storage?: string;
  originalPrice: number;
  sellingPrice: number;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: BrandName;
  category: ProductCategory;
  accessoryType?: AccessoryType;
  images: string[];
  ram: string;
  storage: string;
  originalPrice: number;
  sellingPrice: number;
  rating: number;
  reviewsCount: number;
  isLatest?: boolean;
  isBestSeller?: boolean;
  launchOrder: number; // higher = newer
  inStock: boolean;
  stockLabel: string;
  shortTag?: string;
  description: string;
  colors: ProductColor[];
  variants: ProductVariant[];
  specs: ProductSpec[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  colorName: string;
  quantity: number;
}

export type SortOption = 'best-selling' | 'newest' | 'price-asc' | 'price-desc';

export type PriceRangeKey =
  | 'all'
  | 'under-10000'
  | '10000-15000'
  | '15000-20000'
  | '20000-30000'
  | 'above-30000';
