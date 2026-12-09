/**
 * Model sadržaja – zajednički za katalog, flajer i budući sajt.
 *
 * KONVENCIJA ZA PLACEHOLDERE: svaki tekst u uglastim zagradama, npr. "[NAZIV FIRME]",
 * je privremen. Komponenta <Text> ga automatski prikazuje u posebnom stilu kako bi
 * se jasno video u pregledu i u PDF-u. Kada unesete stvaran podatak, samo uklonite zagrade.
 */

/** Poreklo fotografije – ključno da se ilustracije nikada ne predstave kao fotografije firme. */
export type PhotoSource =
  /** Privremena ilustrativna fotografija (slobodna licenca) – SAMO za prototip. */
  | "ilustrativna"
  /** Stvarna fotografija firme, proizvoda ili ambalaže. */
  | "firma";

export interface Photo {
  /** Putanja u /public (npr. "/photos/ilustrativne/vrganj-suma.jpg"). */
  src: string;
  alt: string;
  source: PhotoSource;
  /** Tačka fokusa za kadriranje (CSS object-position), npr. "50% 35%". */
  focus?: string;
  /** Obavezno za ilustrativne fotografije: autor i licenca. */
  credit?: { author: string; license: string; url: string };
}

/** Mesto za fotografiju. Ako `photo` nije zadat, prikazuje se dizajnirani okvir sa oznakom. */
export interface PhotoSlot {
  /** Oznaka okvira, npr. "[FOTOGRAFIJA PROIZVODA]". */
  label: string;
  /** Tehnička preporuka za fotografa / dizajnera. */
  hint?: string;
  photo?: Photo;
}

export interface Company {
  name: string;
  /** Kratka brend poruka (naslovna, flajer, sajt). */
  tagline: string;
  /** Pod-naslov: kome se obraćamo. */
  audienceLine: string;
  /** Naslov kratkog predstavljanja (flajer, sajt). */
  introHeading: string;
  /** Kratko predstavljanje (flajer, sajt – hero). */
  shortIntro: string;
  /** Porodična priča (katalog, str. 2; sajt – "O nama"). */
  story: string[];
  /** Poziv na akciju (flajer, kontakt strana, sajt). */
  callToAction: string;
  logo: PhotoSlot;
  contact: {
    phone: string;
    email: string;
    address: string;
    website: string;
  };
  /** Sadržaj QR koda (link ka digitalnom katalogu ili sajtu). */
  qrTarget: string;
}

export interface Category {
  id: string;
  /** Redni broj za prikaz, npr. "01". */
  number: string;
  name: string;
  shortDescription: string;
  photo: PhotoSlot;
}

export interface PackagingOption {
  type: string;
  weight: string;
  note?: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  latinName: string;
  lead: string;
  description: string[];
  /** Preporuka za upotrebu (kratko, za kuvare). */
  usage: string;
  packaging: PackagingOption[];
  specs: SpecRow[];
  photos: {
    product: PhotoSlot;
    packaging: PhotoSlot;
  };
}

export interface CollaborationSegment {
  id: string;
  title: string;
  text: string;
}
