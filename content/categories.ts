import type { Category } from "./types";

/**
 * KATEGORIJE ASORTIMANA – prema ponudi Linea Unica d.o.o. za 2026.
 * Broj kategorija je fleksibilan: katalog i flajer se automatski prilagođavaju.
 */
export const categories: Category[] = [
  {
    id: "kat-1",
    number: "01",
    name: "Pitice sa vrganjima",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-2",
    number: "02",
    name: "Panirani vrganj",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-3",
    number: "03",
    name: "Zamrznuti vrganj",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-4",
    number: "04",
    name: "Suvi vrganj",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-5",
    number: "05",
    name: "Ajvar od pečene paprike",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
  {
    id: "kat-6",
    number: "06",
    name: "Ajvar sa vrganjem",
    shortDescription: "[KRATAK OPIS KATEGORIJE]",
    photo: { label: "[FOTOGRAFIJA KATEGORIJE]" },
  },
];
