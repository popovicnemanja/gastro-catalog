import type { Category } from "./types";

/**
 * KATEGORIJE ASORTIMANA
 * Nazivi u zagradama su radni primeri strukture – potvrditi ili zameniti stvarnim asortimanom.
 * Broj kategorija je fleksibilan: katalog i flajer se automatski prilagođavaju.
 */
export const categories: Category[] = [
  {
    id: "kat-1",
    number: "01",
    name: "[Sveži vrganji]",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-2",
    number: "02",
    name: "[Sušeni vrganji]",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-3",
    number: "03",
    name: "[Smrznuti vrganji]",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-4",
    number: "04",
    name: "[Druge šumske pečurke]",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
];
