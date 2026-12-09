/**
 * Geometrija stranica (sve mere u milimetrima).
 *
 *  ┌──────── slug (samo uz markice za sečenje) ────────┐
 *  │  ┌───── bleed 3 mm (pozadine i fotografije) ────┐  │
 *  │  │  ┌──── trim = konačan format (A4 / A5) ───┐  │  │
 *  │  │  │  ┌── safe = 5 mm: tehnička sigurna zona (ništa važno van nje)
 *  │  │  │  │  ┌── margin = dizajnerska margina za tekstualne blokove
 */
export const FORMATS = {
  A4: { w: 210, h: 297, margin: 16 },
  A5: { w: 148, h: 210, margin: 11 },
} as const;

/** Tehnička sigurna zona od linije sečenja (tekst i logo uvek unutar nje). */
export const SAFE_MM = 5;
export type FormatId = keyof typeof FORMATS;

export const VARIANTS = ["digital", "stampa", "stampa-markice"] as const;
export type Variant = (typeof VARIANTS)[number];

export const VARIANT_LABELS: Record<Variant, string> = {
  digital: "Digitalni PDF",
  stampa: "Štampa · bleed 3 mm",
  "stampa-markice": "Štampa · bleed + markice",
};

export const BLEED_MM = 3;
const SLUG_MM = 10;

export interface Geometry {
  format: FormatId;
  variant: Variant;
  trimW: number;
  trimH: number;
  bleed: number;
  slug: number;
  safe: number;
  margin: number;
  pageW: number;
  pageH: number;
}

export function geometry(format: FormatId, variant: Variant): Geometry {
  const f = FORMATS[format];
  const bleed = variant === "digital" ? 0 : BLEED_MM;
  const slug = variant === "stampa-markice" ? SLUG_MM : 0;
  return {
    format,
    variant,
    trimW: f.w,
    trimH: f.h,
    bleed,
    slug,
    safe: SAFE_MM,
    margin: f.margin,
    pageW: f.w + 2 * (bleed + slug),
    pageH: f.h + 2 * (bleed + slug),
  };
}

export const isVariant = (v: string): v is Variant => (VARIANTS as readonly string[]).includes(v);

export const MM_TO_PT = 72 / 25.4;
