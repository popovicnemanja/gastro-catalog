import type { Product, SpecRow } from "./types";

/**
 * PROIZVODI – svaki proizvod dobija svoju stranu u katalogu.
 * Ne upisivati karakteristike koje nisu potvrđene. Polja u zagradama su privremena.
 *
 * Fotografije proizvoda i ambalaže: dodati samo STVARNE fotografije firme
 * (public/photos/firma/...), sa `source: "firma"`.
 */

/** Standardni redovi specifikacije – nazivi polja, ne vrednosti. */
const specTemplate = (): SpecRow[] => [
  { label: "Oblik / obrada", value: "[OBLIK ILI NAČIN OBRADE]" },
  { label: "Klasa / kalibraža", value: "[KLASA]" },
  { label: "Poreklo", value: "[POREKLO]" },
  { label: "Rok trajanja", value: "[ROK TRAJANJA]" },
  { label: "Čuvanje", value: "[USLOVI ČUVANJA]" },
  { label: "Minimalna porudžbina", value: "[MIN. KOLIČINA]" },
];

const productPhotoHint = "Stvarna fotografija proizvoda · min. 300 dpi u konačnoj veličini";
const packagingPhotoHint = "Stvarna fotografija ambalaže";

export const products: Product[] = [
  {
    id: "proizvod-1",
    categoryId: "kat-1",
    name: "[NAZIV PROIZVODA]",
    latinName: "[Latinski naziv]",
    usage: "[PREPORUKA ZA UPOTREBU U KUHINJI – npr. jela, način pripreme. Samo potvrđene informacije.]",
  lead: "[KRATAK UVOD O PROIZVODU – jedna rečenica koja ga predstavlja kuvaru ili nabavci.]",
    description: [
      "[OPIS PROIZVODA – izgled, način pripreme ili obrade, upotreba u kuhinji. Navesti samo potvrđene informacije.]",
      "[DODATNE NAPOMENE – sezona dostupnosti, mogućnosti isporuke ili posebni zahtevi kupaca.]",
    ],
    packaging: [
      { type: "[VRSTA PAKOVANJA 1]", weight: "[GRAMAŽA]" },
      { type: "[VRSTA PAKOVANJA 2]", weight: "[GRAMAŽA]" },
      { type: "[VRSTA PAKOVANJA 3]", weight: "[GRAMAŽA]" },
    ],
    specs: specTemplate(),
    photos: {
      product: { label: "[FOTOGRAFIJA PROIZVODA]", hint: productPhotoHint },
      packaging: { label: "[FOTOGRAFIJA AMBALAŽE]", hint: packagingPhotoHint },
    },
  },
];

export const getProduct = (id: string) => {
  const p = products.find((x) => x.id === id);
  if (!p) throw new Error(`Nepoznat proizvod: ${id}`);
  return p;
};
