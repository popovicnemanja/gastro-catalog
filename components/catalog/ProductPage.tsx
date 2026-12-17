import { categories, getProduct } from "@/content";
import type { Geometry } from "@/lib/geometry";
import { Sheet } from "@/components/print/Sheet";
import { PhotoSlot } from "@/components/media/PhotoSlot";
import { MushroomWatermark } from "@/components/brand/MushroomWatermark";
import { Ornament } from "@/components/brand/Ornament";
import { Text } from "@/components/primitives/Text";
import { Folio } from "./Folio";

/**
 * Strana proizvoda – šablon koji se ponavlja za svaki proizvod.
 *
 *  ┌────────────┬──────────────┐
 *  │ FOTOGRAFIJA│  kategorija  │   gornja zona (0–188 mm): priča o proizvodu
 *  │  PROIZVODA │  naziv, opis │
 *  ├────────────┴──────────────┤
 *  │ ambalaža │ pakovanja │ spec│  donja zona: podaci za nabavku
 *  └───────────────────────────┘
 */
const SPLIT_Y = 188; // mm od vrha (trim) – granica gornje i donje zone
const PHOTO_W = 101; // mm od leve ivice (trim)

export function ProductPage({
  geo,
  productId,
  pageNumber,
  section,
}: {
  geo: Geometry;
  productId: string;
  pageNumber: number;
  section: string;
}) {
  const p = getProduct(productId);
  const cat = categories.find((c) => c.id === p.categoryId);

  return (
    <Sheet
      geo={geo}
      label={`Proizvod: ${p.id}`}
      background={
        <div className="absolute inset-0 bg-cream-100">
          {/* Fotografija proizvoda – izlazi u bleed levo i gore */}
          <PhotoSlot
            slot={p.photos.product}
            className="absolute left-0 top-0"
            style={{ width: `calc(${PHOTO_W}mm + var(--b))`, height: `calc(${SPLIT_Y}mm + var(--b))` }}
            iconSize={22}
            frameInset="calc(7mm + var(--b)) 7mm 7mm calc(7mm + var(--b))"
          />
          {/* Donja zona – podaci, izlazi u bleed levo, desno i dole */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-cream-200"
            style={{ top: `calc(${SPLIT_Y}mm + var(--b))` }}
          />
          <MushroomWatermark tone="light" width={160} right={-14} bottom={22} />
        </div>
      }
    >
      {/* Tekući naslov */}
      <div
        className="absolute flex items-center justify-between"
        style={{ left: `${PHOTO_W + 12}mm`, right: "var(--margin)", top: "15mm" }}
      >
        <span className="eyebrow-sm text-coal-800/80">{section}</span>
        {/* Broj kategorije je uvek označen rečju „Kategorija“ – broj strane je samo u podnožju (Folio). */}
        {cat && <span className="eyebrow-sm text-gold-800">Kategorija {cat.number}</span>}
      </div>

      {/* Priča o proizvodu */}
      <article className="absolute" style={{ left: `${PHOTO_W + 12}mm`, right: "var(--margin)", top: "40mm" }}>
        {cat && (
          <div className="eyebrow mb-[5mm] text-gold-700">
            <Text>{cat.name}</Text>
          </div>
        )}
        <h2 className="display text-coal-900" style={{ fontSize: "26pt" }}>
          <Text>{p.name}</Text>
        </h2>
        <div className="mt-[2.5mm] font-serif text-gold-700" style={{ fontSize: "12pt" }}>
          <Text>{p.latinName}</Text>
        </div>
        <Ornament width={26} align="left" className="my-[7mm] text-gold-500" />
        <p className="font-serif text-coal-800" style={{ fontSize: "12pt", lineHeight: 1.42, fontWeight: 400 }}>
          <Text>{p.lead}</Text>
        </p>
        <div className="mt-[6mm] space-y-[3mm]">
          {p.description.map((para, i) => (
            <p key={i} className="body-copy text-ink/80">
              <Text>{para}</Text>
            </p>
          ))}
        </div>
      </article>

      {/* Preporuka za upotrebu – poravnato uz dno gornje zone */}
      <aside
        className="absolute border-l-[0.35mm] border-gold-500 pl-[4.5mm]"
        style={{ left: `${PHOTO_W + 12}mm`, right: "var(--margin)", bottom: `${297 - SPLIT_Y + 12}mm` }}
      >
        <div className="eyebrow-sm text-gold-800">
          Preporuka za upotrebu
        </div>
        <p className="mt-[2mm] font-serif text-coal-800" style={{ fontSize: "10.5pt", lineHeight: 1.42 }}>
          <Text>{p.usage}</Text>
        </p>
      </aside>

      {/* Donja zona: ambalaža, pakovanja, specifikacije */}
      <div
        className="absolute grid"
        style={{
          left: "var(--margin)",
          right: "var(--margin)",
          top: `${SPLIT_Y + 12}mm`,
          gridTemplateColumns: "40mm 50mm 1fr",
          columnGap: "9mm",
        }}
      >
        <PhotoSlot slot={p.photos.packaging} className="h-[56mm]" iconSize={10} frameInset={2.5} />

        <section>
          <h3 className="font-serif text-coal-900" style={{ fontSize: "13pt", fontWeight: 500 }}>
            Dostupna pakovanja
          </h3>
          <ul className="mt-[3mm] border-t-[0.2mm] border-gold-500/60">
            {p.packaging.map((opt, i) => (
              <li key={i} className="border-b-[0.2mm] border-coal-900/12 py-[2.4mm]">
                <div className="font-sans text-coal-900" style={{ fontSize: "7.8pt", fontWeight: 400 }}>
                  <Text>{opt.type}</Text>
                </div>
                <div className="mt-[0.6mm] font-serif text-gold-800" style={{ fontSize: "10.5pt", fontWeight: 500 }}>
                  <Text>{opt.weight}</Text>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-serif text-coal-900" style={{ fontSize: "13pt", fontWeight: 500 }}>
            Specifikacija
          </h3>
          <dl className="mt-[3mm] border-t-[0.2mm] border-gold-500/60">
            {p.specs.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-[3mm] border-b-[0.2mm] border-coal-900/12 py-[1.75mm]">
                <dt className="eyebrow-sm text-coal-800/80" style={{ letterSpacing: "0.14em" }}>
                  {s.label}
                </dt>
                <dd className="text-right font-sans text-coal-900" style={{ fontSize: "7.6pt", fontWeight: 400 }}>
                  <Text>{s.value}</Text>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Folio page={pageNumber} section={section} />
    </Sheet>
  );
}
