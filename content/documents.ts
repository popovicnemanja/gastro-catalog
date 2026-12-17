/**
 * RASPORED DOKUMENATA
 * Katalog je lista strana – dodavanje, brisanje i premeštanje strana radi se ovde.
 * Faza 1 (pregled dizajna): naslovna + uzorak strane proizvoda.
 */
export type CatalogPage =
  | { kind: "cover" }
  | { kind: "product"; productId: string; section: string };

export const catalogPages: CatalogPage[] = [
  { kind: "cover" },
  { kind: "product", productId: "proizvod-1", section: "Asortiman" },
  { kind: "product", productId: "proizvod-2", section: "Asortiman" },
];

/** Strane planirane za sledeću fazu (prikazuju se u pregledu kao plan). */
export const catalogPlannedPages = [
  "Predstavljanje firme",
  "Pregled asortimana",
  "Strane proizvoda (po jedna za svaki proizvod)",
  "Poslovna saradnja",
  "Kontakt",
];

export const documentMeta = {
  catalogTitle: "Katalog proizvoda",
  flyerTitle: "Flajer",
} as const;

/** Prikaz oznake na ilustrativnim fotografijama (preporuka: uključeno dok traje prototip). */
export const showIllustrativeLabels = true;
