import type { Company } from "./types";

/**
 * PODACI O FIRMI – jedno mesto za izmene.
 * Sve u [UGLASTIM ZAGRADAMA] je privremeno i mora se zameniti stvarnim podacima.
 *
 * `tagline`, `audienceLine`, `introHeading` i `callToAction` su PREDLOZI teksta (ne sadrže tvrdnje o poreklu,
 * sertifikatima, kapacitetima ili karakteristikama proizvoda) – potvrditi ili izmeniti.
 */
export const company: Company = {
  name: "[NAZIV FIRME]",
  tagline: "Iz šume, za vrhunsku kuhinju.",
  audienceLine: "Vrganji i šumske pečurke za restorane, hotele i distributere",
  introHeading: "Porodična firma za profesionalnu gastronomiju",
  shortIntro:
    "[KRATKO PREDSTAVLJANJE FIRME – 2 do 3 rečenice: ko ste, čime se bavite i po čemu se razlikujete.]",
  story: [
    "[PORODIČNA PRIČA – kako je firma nastala, ko je vodi i koje vrednosti prenosite kroz generacije.]",
    "[NAČIN RADA – otkup, prerada i/ili distribucija, opisani onako kako zaista radite.]",
  ],
  callToAction: "Zatražite ponudu za vaše poslovanje.",
  logo: {
    label: "[LOGO]",
    hint: "Vektorski format (SVG, PDF ili AI), svetla i tamna varijanta.",
  },
  contact: {
    phone: "[TELEFON]",
    email: "[E-MAIL]",
    address: "[ADRESA]",
    website: "[WEB ADRESA]",
  },
  // Privremeno: QR kod sadrži ovaj tekst, ne pravi link. Zameniti stvarnim URL-om kataloga ili sajta.
  qrTarget: "[LINK KA DIGITALNOM KATALOGU]",
};
