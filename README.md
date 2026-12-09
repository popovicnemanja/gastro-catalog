# Premium katalog i A5 flajer – šumske pečurke

Prodajni materijali za porodičnu firmu (vrganji i druge šumske pečurke), napravljeni kao
React komponente sa **zajedničkim sadržajem i vizuelnim identitetom**. Ista osnova kasnije
služi za prezentacioni sajt.

> **Status: faza 1 – pregled dizajna.** Gotovi su naslovna strana kataloga, uzorak strane
> proizvoda i obe strane A5 flajera. Ostale strane kataloga čekaju odobrenje dizajna.

## Pokretanje

```bash
npm install
npx playwright install chromium   # jednom, za PDF izvoz (nije potrebno ako je CHROMIUM_PATH postavljen)
npm run dev                       # http://localhost:3000
```

| Adresa | Sadržaj |
| --- | --- |
| `/` | Pregled: dokumenti, paleta, tipografija, napomene o fotografijama |
| `/katalog/digital` · `/katalog/stampa` · `/katalog/stampa-markice` | Katalog A4 |
| `/flajer/digital` · `/flajer/stampa` · `/flajer/stampa-markice` | Flajer A5, obostrani |
| `/api/pdf?doc=katalog&variant=stampa` | PDF izvoz (isto rade dugmad u pregledu) |

Svi PDF-ovi odjednom (server mora da radi): `npm run pdf` → folder `exports/`.

## Varijante izvoza

| Varijanta | Veličina strane | Namena |
| --- | --- | --- |
| `digital` | tačno A4 / A5 | slanje e-mailom, web, ekran |
| `stampa` | format + 3 mm bleed sa svake strane; TrimBox i BleedBox upisani u PDF | štamparija |
| `stampa-markice` | kao `stampa` + 10 mm prostora sa markicama za sečenje | štamparije koje traže markice |

Detalji i ono što **još nije provereno** za štampu: [`docs/STAMPA.md`](docs/STAMPA.md).

## Gde se menja sadržaj – jedno mesto za sve

```
content/
  company.ts        naziv, brend poruka, predstavljanje, kontakt, QR link
  categories.ts     kategorije asortimana (broj je fleksibilan)
  products.ts       proizvodi: opis, pakovanja, gramaža, specifikacija, mesta za fotografije
  collaboration.ts  poslovna saradnja: restorani, hoteli, distributeri, veleprodaja
  photos.ts         registar fotografija (ilustrativne vs. fotografije firme)
  documents.ts      redosled strana kataloga
```

Katalog, flajer i budući sajt čitaju iste podatke – podatak se unosi jednom.

**Privremeni sadržaj** se piše u uglastim zagradama: `[NAZIV FIRME]`, `[GRAMAŽA]`, `[KONTAKT]`…
Komponenta `<Text>` ga automatski označava, a u pregledu ga dugme
„Istakni privremeni sadržaj“ boji žuto. Kad se unese stvaran tekst bez zagrada, oznaka nestaje.

Tekstovi `tagline`, `audienceLine`, `introHeading` i `callToAction` u `company.ts` su **predlozi**
bez tvrdnji o poreklu, sertifikatima, kapacitetima ili karakteristikama – treba ih potvrditi.

## Fotografije

- `public/photos/ilustrativne/` – privremene fotografije sa Wikimedia Commons (slobodna licenca),
  **samo za prototip**. Ne prikazuju proizvode firme i u pregledu i PDF-u nose vidljivu oznaku
  „Ilustrativna fotografija · prototip“ sa autorom i licencom.
- `public/photos/firma/` – samo stvarne fotografije firme, proizvoda i ambalaže
  (uputstvo u `README.md` u tom folderu).
- Mesta za **fotografije proizvoda i ambalaže nikad se ne popunjavaju ilustracijama** –
  ostaju dizajnirani okviri `[FOTOGRAFIJA PROIZVODA]` / `[FOTOGRAFIJA AMBALAŽE]`.

| Fotografija | Autor | Licenca | Izvor |
| --- | --- | --- | --- |
| Vrganj u jesenjem lišću (naslovna, flajer) | Haagen01 | CC0 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Boletus_Edulis_2025.jpg) |

## Struktura koda

```
app/
  page.tsx                  pregled projekta
  katalog/[variant]/        katalog (digital | stampa | stampa-markice)
  flajer/[variant]/         flajer
  api/pdf/route.ts          PDF izvoz
  globals.css               dizajn tokeni (boje, fontovi, tipografski stilovi)
components/
  brand/                    LogoMark, Ornament
  media/                    PhotoSlot (fotografija ili prazan okvir), oznaka ilustracije
  print/                    Sheet (strana sa bleed-om i markicama), DocumentView, PageStyle
  catalog/                  CoverPage, ProductPage, Folio
  flyer/                    FlyerFront, FlyerBack
  shared/                   ContactList, QrCode (vektorski)
  primitives/Text.tsx       automatsko označavanje [placeholdera]
lib/
  geometry.ts               formati, bleed, sigurna zona, margine (mm)
  pdf/render.ts             Chromium → PDF, zatim pdf-lib: tačne dimenzije, TrimBox/BleedBox
scripts/export-pdf.mjs      izvoz svih varijanti
```

## Tehnologija i zašto

| Biblioteka | Zašto |
| --- | --- |
| Next.js + React + TypeScript | komponente sa zajedničkim podacima; ista osnova za budući sajt |
| Tailwind CSS 4 | dizajn tokeni na jednom mestu (`@theme`), dosledni razmaci i boje |
| playwright-core (Chromium) | PDF iz istog HTML/CSS-a kao pregled: precizan raspored u mm, vektorski tekst, ugrađeni fontovi, fotografije u originalnoj rezoluciji |
| pdf-lib | posle izvoza: tačne dimenzije strane, TrimBox/BleedBox, metapodaci |
| qrcode | QR kod kao vektor (SVG) |
| @fontsource/eb-garamond, @fontsource/jost | fontovi lokalno, bez CDN-a; statičke verzije jer se u PDF ugrađuju kao TrueType (varijabilne bi bile Type 3) |

**Fontovi:** EB Garamond (naslovi, brend poruke) i Jost (opisi, specifikacije, kontakt).
Prvobitno je testiran Cormorant Garamond, ali su kvačice na č, š, ž bile pomerene – zato EB Garamond,
koji ispravno prikazuje sve srpske znakove u svim stilovima.
