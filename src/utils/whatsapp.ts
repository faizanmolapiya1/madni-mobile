import { STORE_CONFIG } from '../config/storeConfig';
import { formatPrice } from './format';

export function buildProductWhatsAppUrl(params: {
  productName: string;
  variantLabel?: string;
  colorName?: string;
  price: number;
  quantity: number;
}): string {
  const details = [
    `Hello ${STORE_CONFIG.brandName}! I would like to order:`,
    `• Product: ${params.productName}`,
    params.variantLabel ? `• Variant: ${params.variantLabel}` : null,
    params.colorName ? `• Color: ${params.colorName}` : null,
    `• Unit Price: ${formatPrice(params.price)}`,
    `• Quantity: ${params.quantity}`,
    `• Estimated Total: ${formatPrice(params.price * params.quantity)}`,
    '',
    'Please confirm availability and delivery details.',
  ]
    .filter(Boolean)
    .join('\n');

  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(details)}`;
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage ||
    `Hello ${STORE_CONFIG.brandName}, I have an enquiry about smartphones and accessories on your store.`;
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
