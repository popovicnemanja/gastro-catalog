# Priprema za štampu – stanje i provera

PDF varijante `stampa` i `stampa-markice` su **pripremljene za proveru u štampariji**, ali **nisu
proglašene štamparski spremnim**. Sledeća tabela razdvaja ono što je urađeno i izmereno od onoga
što još treba proveriti.

## Urađeno i provereno (alatima `pdfinfo`, `pdffonts`, `pdfimages`)

| Stavka | Stanje |
| --- | --- |
| Format | A4 210 × 297 mm, A5 148 × 210 mm – TrimBox tačno na formatu |
| Bleed | 3 mm sa svake strane; pozadine i fotografije se prostiru do ivice bleed-a; BleedBox upisan |
| Markice | opciono (`stampa-markice`), 10 mm van bleed-a, odmaknute od bleed zone |
| Sigurna zona | tekst i logo najmanje 5 mm od linije sečenja (vidljivo u pregledu kao plava linija) |
| Fontovi | svi ugrađeni kao TrueType subset (EB Garamond, Jost) – nema Type 3 fontova |
| Srpski znakovi | č ć š ž đ Č Ć Š Ž Đ ispravni u tekstu PDF-a (proverena ekstrakcija teksta) |
| Veličina i kontrast teksta | sav tekst ≥ 6 pt; kontrast ≥ 4.5:1 prema stvarnoj pozadini (tekst ≥ 14 pt: ≥ 3:1) – automatska provera `npm run check:print`. Sitan zlatni tekst na svetloj podlozi koristi tamniju nijansu `gold-800`. |
| Tekst i QR | vektorski |
| Fotografije | ugrađene u originalnoj rezoluciji bez dodatne kompresije (ilustrativna naslovna: ~353 ppi u konačnoj veličini) |

Napomena: Chromium zaokružuje veličinu strane na cele piksele, pa izvoz renderuje na stranu
veću za 1 mm i zatim postavlja MediaBox na tačne mere (`lib/pdf/render.ts`). Ishodište MediaBox-a
nije (0, 0), što je ispravan PDF; ako neki stariji alat štamparije to ne prihvati, prijaviti.

## NIJE urađeno – treba dogovoriti sa štamparijom

| Stavka | Stanje i preporuka |
| --- | --- |
| **Boje (CMYK)** | PDF je u **RGB** (sRGB). Chromium ne može da izveze CMYK. Opcije: (1) štamparija konvertuje sa svojim profilom – uobičajeno za digitalnu štampu; (2) konverzija pre predaje sa ICC profilom koji štamparija zada (npr. PSO Coated v3 / FOGRA51 ili ISO Coated v2 / FOGRA39) – Ghostscript ili Acrobat Preflight. Tamno zelena i zlatna su najosetljivije na konverziju: tražiti probni otisak. |
| **Zlatni detalji** | trenutno CMYK/RGB imitacija zlata. Ako se želi pravo zlato (folija ili Pantone metalik), to je posebna boja i poseban sloj – odluka za kasnije. |
| **Crna i tamne površine** | velike tamnozelene površine (naslovna, flajer) – proveriti ukupnu pokrivenost bojom (TAC) posle konverzije u CMYK. |
| **Providnost** | prelazi preko fotografije koriste providnost. Za PDF/X-4 to je u redu; ako štamparija traži PDF/X-1a, providnost mora biti spljoštena. |
| **PDF/X standard** | PDF nije sertifikovan kao PDF/X. Proveriti šta štamparija traži. |
| **Rezolucija stvarnih fotografija** | stvarne fotografije firme moraju imati min. 300 ppi u konačnoj veličini – proveriti kad stignu. |
| **Papir i dorada** | gramatura, premaz (mat/sjaj), plastifikacija, povez kataloga (broj strana mora biti deljiv sa 4 za šivenje) – dogovor sa štamparijom. |

## Kontrolna lista pre slanja u štampu

1. Svi `[PLACEHOLDERI]` zamenjeni (pregled → „Istakni privremeni sadržaj“ ne pokazuje ništa).
2. Ilustrativne fotografije zamenjene stvarnim ili svesno zadržane uz dozvolu licence;
   oznaka „Ilustrativna fotografija · prototip“ isključena (`showIllustrativeLabels` u `content/documents.ts`).
3. QR kod vodi na stvaran, proveren link (skenirati telefonom sa odštampanog probnog otiska).
4. Tehnička specifikacija štamparije: profil boja, PDF standard, bleed, markice.
5. Probni otisak (proof) odobren.
