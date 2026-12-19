import { Product } from '../types/product';

export interface ParsedProductCapabilities {
  ramGb: number;
  storageGb: number;
  batteryMah: number;
  chargingWatts: number;
  maxCameraMp: number;
  has5G: boolean;
  hasAmoled: boolean;
  has120Hz: boolean;
  hasCurvedDisplay: boolean;
  hasOis: boolean;
  hasTelephoto: boolean;
  hasWirelessCharging: boolean;
  hasIp68: boolean;
}

function parseGb(text: string): number {
  const tbMatch = text.match(/(\d+)\s*tb/i);
  if (tbMatch) return Number(tbMatch[1]) * 1024;
  const gbMatch = text.match(/(\d+)\s*gb/i);
  return gbMatch ? Number(gbMatch[1]) : 0;
}

export function getProductCapabilities(product: Product): ParsedProductCapabilities {
  const specsJoined = product.specs.map((s) => `${s.label}: ${s.value}`).join(' | ');
  const fullText = `${product.name} ${product.description} ${product.stockLabel} ${specsJoined}`;

  const ramGb = Math.max(
    parseGb(product.ram),
    ...product.variants.map((v) => parseGb(v.ram || ''))
  );
  const storageGb = Math.max(
    parseGb(product.storage),
    ...product.variants.map((v) => parseGb(v.storage || ''))
  );

  const batteryMatch = fullText.match(/(\d[\d,]{3,4})\s*mAh/i);
  const batteryMah = batteryMatch ? Number(batteryMatch[1].replace(/,/g, '')) : 0;

  const wattMatches = [...fullText.matchAll(/(\d{2,3})\s*W/gi)].map((m) => Number(m[1]));
  const chargingWatts = wattMatches.length > 0 ? Math.max(...wattMatches) : 0;

  const rearCameraSpecs = product.specs
    .filter((s) => /camera/i.test(s.label))
    .map((s) => s.value)
    .join(' ');
  const mpMatches = [...rearCameraSpecs.matchAll(/(\d{2,3})\s*MP/gi)].map((m) => Number(m[1]));
  const maxCameraMp = mpMatches.length > 0 ? Math.max(...mpMatches) : 0;

  return {
    ramGb,
    storageGb,
    batteryMah,
    chargingWatts,
    maxCameraMp,
    has5G: /\b5G\b/i.test(fullText),
    hasAmoled: /AMOLED|pOLED|OLED/i.test(fullText),
    has120Hz: /120Hz/i.test(fullText),
    hasCurvedDisplay: /Curved/i.test(fullText),
    hasOis: /\bOIS\b/i.test(fullText),
    hasTelephoto: /Telephoto|Periscope/i.test(fullText),
    hasWirelessCharging: /Wireless|MagSafe|AIRVOOC/i.test(fullText),
    hasIp68: /IP68|IP69|IP67/i.test(fullText),
  };
}
