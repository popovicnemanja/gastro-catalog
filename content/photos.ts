import type { Photo } from "./types";

/**
 * REGISTAR FOTOGRAFIJA
 *
 * public/photos/ilustrativne/  → privremene fotografije sa slobodnom licencom, SAMO za prototip.
 *                                Ne prikazuju proizvode firme. U pregledu i PDF-u nose oznaku
 *                                "Ilustrativna fotografija · prototip" sa autorom i licencom.
 * public/photos/firma/          → stvarne fotografije firme, proizvoda i ambalaže (prazno dok ne stignu).
 *
 * Mesta za fotografije proizvoda i ambalaže NIKADA se ne popunjavaju ilustrativnim
 * fotografijama – ostaju dizajnirani okviri dok ne stignu stvarne fotografije.
 */
const commonsCC0 = {
  author: "Haagen01 / Wikimedia Commons",
  license: "CC0",
  url: "https://commons.wikimedia.org/wiki/File:Boletus_Edulis_2025.jpg",
};

export const photos = {
  /** Naslovna kataloga – uspravni kadar. */
  coverPorcini: {
    src: "/photos/ilustrativne/vrganj-jesenja-suma.jpg",
    alt: "Vrganj u jesenjem lišću – ilustrativna fotografija, nije proizvod firme",
    source: "ilustrativna",
    focus: "50% 40%",
    credit: commonsCC0,
  },
  /** Flajer – prednja strana, širi kadar iste fotografije. */
  flyerPorcini: {
    src: "/photos/ilustrativne/vrganj-jesenja-suma-sirok.jpg",
    alt: "Vrganj u jesenjem lišću – ilustrativna fotografija, nije proizvod firme",
    source: "ilustrativna",
    focus: "50% 45%",
    credit: commonsCC0,
  },
  /** Stvarna fotografija: panirani vrganj firme, serviran u restoranu (doterane boje, ispeglan stolnjak). */
  paniraniVrganj: {
    src: "/photos/firma/panirani-vrganj-restoran.jpg",
    alt: "Panirani vrganj Linea Unica, serviran u restoranu sa pomfritom i kečapom",
    source: "firma",
    focus: "50% 52%",
  },
} satisfies Record<string, Photo>;

export const illustrativePhotos: Photo[] = [photos.coverPorcini];
