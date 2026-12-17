import { collaboration, company } from "@/content";
import type { Geometry } from "@/lib/geometry";
import { Sheet } from "@/components/print/Sheet";
import { MushroomWatermark } from "@/components/brand/MushroomWatermark";
import { Ornament } from "@/components/brand/Ornament";
import { ContactList } from "@/components/shared/ContactList";
import { QrCode } from "@/components/shared/QrCode";
import { Text } from "@/components/primitives/Text";

const BAND_Y = 126; // mm od vrha (trim) – početak tamne kontakt zone
const NUMERALS = ["I", "II", "III", "IV", "V", "VI"];

/** A5 flajer – zadnja strana. */
export function FlyerBack({ geo }: { geo: Geometry }) {
  return (
    <Sheet
      geo={geo}
      label="Flajer – zadnja"
      background={
        <div className="absolute inset-0 bg-cream-100">
          <MushroomWatermark tone="light" width={130} right={-10} bottom={84} />
          <div className="absolute bottom-0 left-0 right-0 bg-coal-900" style={{ top: `calc(${BAND_Y}mm + var(--b))` }} />
        </div>
      }
    >
      {/* Predstavljanje */}
      <section className="absolute" style={{ left: "var(--margin)", right: "var(--margin)", top: "14mm" }}>
        <div className="eyebrow text-gold-700">O nama</div>
        <h2 className="display mt-[3mm] text-coal-900" style={{ fontSize: "17pt", lineHeight: 1.12 }}>
          <Text>{company.introHeading}</Text>
        </h2>
        <Ornament width={22} align="left" className="my-[3.5mm] text-gold-500" />
        <p className="body-copy text-ink/80" style={{ fontSize: "8.2pt" }}>
          <Text>{company.shortIntro}</Text>
        </p>
      </section>

      {/* Poslovna saradnja */}
      <section className="absolute" style={{ left: "var(--margin)", right: "var(--margin)", top: "60mm" }}>
        <div className="flex items-center gap-[4mm]">
          <div className="eyebrow shrink-0 text-gold-700">Poslovna saradnja</div>
          <div className="h-0 flex-1 border-t-[0.2mm] border-gold-500/50" />
        </div>
        <ul className="mt-[2mm] grid grid-cols-2 gap-x-[8mm]">
          {collaboration.map((c, i) => (
            <li key={c.id} className="border-b-[0.2mm] border-coal-900/12 py-[3.4mm]">
              <div className="flex items-baseline gap-[2.4mm]">
                <span className="w-[5mm] font-serif text-gold-700" style={{ fontSize: "10pt" }}>
                  {NUMERALS[i]}
                </span>
                <span className="font-serif text-coal-900" style={{ fontSize: "12pt", fontWeight: 500 }}>
                  {c.title}
                </span>
              </div>
              <p className="mt-[1.2mm] pl-[7.4mm] font-sans text-ink/70" style={{ fontSize: "6.9pt", lineHeight: 1.5, fontWeight: 300 }}>
                <Text>{c.text}</Text>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Kontakt */}
      <section className="absolute" style={{ left: "var(--margin)", right: "var(--margin)", top: `${BAND_Y + 13}mm` }}>
        <p className="font-serif text-cream-50" style={{ fontSize: "15pt", lineHeight: 1.2 }}>
          <Text>{company.callToAction}</Text>
        </p>
        <Ornament width={22} align="left" className="mb-[4mm] mt-[3.5mm] text-gold-400" />
        <div className="flex items-end justify-between">
          <ContactList tone="dark" />
          <div className="flex flex-col items-center">
            <div className="rounded-[1mm] bg-cream-50 p-[2.2mm]">
              <QrCode value={company.qrTarget} size={20} />
            </div>
            <div className="mt-[2.2mm] text-center font-sans text-cream-100/70" style={{ fontSize: "6pt", letterSpacing: "0.08em", lineHeight: 1.45 }}>
              Digitalni katalog
              <br />
              <span className="text-gold-300/90">
                <Text>[PRIVREMENI QR KOD]</Text>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="absolute flex items-center justify-between" style={{ left: "var(--margin)", right: "var(--margin)", bottom: "8mm" }}>
        <span className="eyebrow-sm text-cream-100/75">
          <Text>{company.name}</Text>
        </span>
        <span className="eyebrow-sm text-cream-100/75">
          {company.tagline}
        </span>
      </div>
    </Sheet>
  );
}
