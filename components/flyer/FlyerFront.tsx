import { categories, collaboration, company, photos } from "@/content";
import type { Geometry } from "@/lib/geometry";
import { Sheet } from "@/components/print/Sheet";
import { PhotoSlot } from "@/components/media/PhotoSlot";
import { LogoMark } from "@/components/brand/LogoMark";
import { MushroomWatermark } from "@/components/brand/MushroomWatermark";
import { Ornament } from "@/components/brand/Ornament";
import { Text } from "@/components/primitives/Text";

const PHOTO_H = 122; // mm od vrha (trim)

/** A5 flajer – prednja strana. */
export function FlyerFront({ geo }: { geo: Geometry }) {
  return (
    <Sheet
      geo={geo}
      label="Flajer – prednja"
      background={
        <div className="absolute inset-0 bg-coal-900">
          <PhotoSlot
            photo={photos.paniraniVrganj}
            className="absolute left-0 right-0 top-0"
            style={{ height: `calc(${PHOTO_H}mm + var(--b))` }}
            labelCorner="bottom-right"
            labelOffset={[13, 12]}
          >
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(17,17,17,.86) 0%, rgba(17,17,17,.58) 15%, rgba(17,17,17,0) 34%), linear-gradient(to top, #161616 0%, #161616 3%, rgba(22,22,22,.86) 13%, rgba(22,22,22,0) 42%), rgba(17,17,17,.1)",
              }}
            />
          </PhotoSlot>
          {/* Prekriva subpikselni spoj fotografije i pozadine */}
          <div className="absolute bottom-0 left-0 right-0 bg-coal-900" style={{ top: `calc(${PHOTO_H}mm + var(--b) - 0.8mm)` }} />
          <MushroomWatermark tone="dark" width={150} right={-24} bottom={-2} />
        </div>
      }
    >
      <div className="absolute left-0 right-0 flex justify-center" style={{ top: "10mm" }}>
        <LogoMark size={15} tone="light" />
      </div>

      <div className="absolute text-center" style={{ left: "var(--margin)", right: "var(--margin)", top: `${PHOTO_H - 6}mm` }}>
        <h1 className="display uppercase text-cream-50" style={{ fontSize: "22pt", letterSpacing: "0.08em", fontWeight: 400 }}>
          <Text>{company.name}</Text>
        </h1>
        <Ornament width={30} className="my-[4.5mm] text-gold-400" />
        <p className="font-serif text-gold-300" style={{ fontSize: "13pt", lineHeight: 1.25 }}>
          <Text>{company.tagline}</Text>
        </p>
      </div>

      {/* Glavne kategorije */}
      <div className="absolute" style={{ left: "16mm", right: "16mm", top: `${PHOTO_H + 32}mm` }}>
        <div className="eyebrow-sm mb-[3.5mm] text-center text-cream-100/75">
          Asortiman
        </div>
        <ul className="grid grid-cols-2 border-t-[0.2mm] border-cream-100/15">
          {categories.map((c, i) => (
            <li
              key={c.id}
              className="flex items-baseline gap-[2.6mm] border-b-[0.2mm] border-cream-100/15 py-[2.6mm]"
              style={{ paddingLeft: i % 2 ? "5mm" : 0, borderLeft: i % 2 ? "0.2mm solid rgb(244 238 226 / .15)" : undefined }}
            >
              <span className="font-serif text-gold-400" style={{ fontSize: "10pt" }}>
                {c.number}
              </span>
              <span className="font-sans text-cream-50" style={{ fontSize: "8pt", fontWeight: 400, letterSpacing: "0.03em" }}>
                <Text>{c.name}</Text>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute text-center" style={{ left: "var(--margin)", right: "var(--margin)", bottom: "9mm" }}>
        <span className="eyebrow-sm text-cream-100/75">
          {collaboration.map((c) => c.title).join("  ·  ")}
        </span>
      </div>
    </Sheet>
  );
}
