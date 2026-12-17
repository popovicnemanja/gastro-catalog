import type { Product, SpecRow } from "./types";
import { photos } from "./photos";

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
    categoryId: "kat-6",
    name: "Ajvar sa vrganjem",
    latinName: "Boletus edulis",
    usage: "[PREPORUKA ZA UPOTREBU U KUHINJI – npr. jela, način pripreme. Samo potvrđene informacije.]",
    lead: "[KRATAK UVOD O PROIZVODU – jedna rečenica koja ga predstavlja kuvaru ili nabavci.]",
    description: [
      "Sastojci: pečena paprika, suncokretovo ulje, vrganj (Boletus edulis), so. Posni proizvod.",
      "[DODATNE NAPOMENE – sezona dostupnosti, mogućnosti isporuke ili posebni zahtevi kupaca.]",
    ],
    packaging: [
      { type: "Tegla", weight: "350 g" },
      { type: "Tegla", weight: "550 g" },
    ],
    specs: specTemplate(),
    photos: {
      product: { label: "[FOTOGRAFIJA PROIZVODA]", hint: productPhotoHint },
      packaging: { label: "[FOTOGRAFIJA AMBALAŽE]", hint: packagingPhotoHint },
    },
  },
  {
    id: "proizvod-2",
    categoryId: "kat-2",
    name: "Panirani vrganj",
    latinName: "Boletus edulis",
    usage: "[PREPORUKA ZA UPOTREBU U KUHINJI – npr. način pripreme (prženje, rerna), prilozi. Samo potvrđene informacije.]",
    lead: "[KRATAK UVOD O PROIZVODU – jedna rečenica koja ga predstavlja kuvaru ili nabavci.]",
    description: [
      "[OPIS PROIZVODA – izgled, način pripreme ili obrade, upotreba u kuhinji. Navesti samo potvrđene informacije.]",
      "Posni proizvod.",
    ],
    packaging: [
      { type: "[VRSTA PAKOVANJA]", weight: "1 kg" },
      { type: "[VRSTA PAKOVANJA]", weight: "300 g" },
    ],
    specs: specTemplate(),
    photos: {
      product: { label: "[FOTOGRAFIJA PROIZVODA]", hint: productPhotoHint, photo: photos.paniraniVrganj },
      packaging: { label: "[FOTOGRAFIJA AMBALAŽE]", hint: packagingPhotoHint },
    },
  },
];

export const getProduct = (id: string) => {
  const p = products.find((x) => x.id === id);
  if (!p) throw new Error(`Nepoznat proizvod: ${id}`);
  return p;
};
