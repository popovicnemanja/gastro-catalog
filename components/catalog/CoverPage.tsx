import { collaboration, company, documentMeta, photos } from "@/content";
import type { Geometry } from "@/lib/geometry";
import { Sheet } from "@/components/print/Sheet";
import { PhotoSlot } from "@/components/media/PhotoSlot";
import { LogoMark } from "@/components/brand/LogoMark";
import { Ornament } from "@/components/brand/Ornament";
import { Text } from "@/components/primitives/Text";

/** Naslovna strana kataloga. */
export function CoverPage({ geo }: { geo: Geometry }) {
  return (
    <Sheet
      geo={geo}
      label="Naslovna"
      background={
        <div className="absolute inset-0 bg-forest-950">
          <PhotoSlot
            photo={photos.coverPorcini}
            className="absolute inset-0"
            labelCorner="top-right"
            labelOffset={[19, 46]}
          >
            {/* Tonski slojevi: čitljivost teksta i dubina */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(19,27,21,.78) 0%, rgba(19,27,21,.35) 14%, rgba(19,27,21,0) 30%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, #131b15 0%, rgba(19,27,21,.96) 20%, rgba(19,27,21,.8) 31%, rgba(19,27,21,.35) 45%, rgba(19,27,21,0) 58%), rgba(19,27,21,.12)",
              }}
            />
          </PhotoSlot>
        </div>
      }
    >
      {/* Zaglavlje */}
      <header className="absolute flex items-start justify-between" style={{ left: "18mm", right: "18mm", top: "16mm" }}>
        <span className="eyebrow mt-[10mm] w-[50mm] text-cream-100/80">{documentMeta.catalogTitle}</span>
        <LogoMark size={23} tone="light" />
        <span className="eyebrow mt-[10mm] w-[50mm] text-right text-cream-100/80">
          Izdanje <Text>[GODINA]</Text>
        </span>
      </header>

      {/* Glavni blok */}
      <div className="absolute text-center" style={{ left: "18mm", right: "18mm", bottom: "38mm" }}>
        <div className="eyebrow mb-[6mm] text-gold-300">Vrganji · Šumske pečurke</div>
        <h1 className="display uppercase text-cream-50" style={{ fontSize: "34pt", letterSpacing: "0.08em", fontWeight: 400 }}>
          <Text>{company.name}</Text>
        </h1>
        <Ornament width={40} className="my-[7mm] text-gold-400" />
        <p className="font-serif italic text-cream-100" style={{ fontSize: "18pt", lineHeight: 1.25, fontWeight: 400 }}>
          <Text>{company.tagline}</Text>
        </p>
        <p className="mx-auto mt-[4.5mm] max-w-[120mm] font-sans text-cream-100/70" style={{ fontSize: "8.6pt", fontWeight: 300, letterSpacing: "0.05em" }}>
          <Text>{company.audienceLine}</Text>
        </p>
      </div>

      {/* Podnožje */}
      <footer
        className="absolute flex items-center justify-between border-t-[0.2mm] border-cream-100/20 pt-[4mm]"
        style={{ left: "18mm", right: "18mm", bottom: "14mm" }}
      >
        <span className="eyebrow text-cream-100/60" style={{ fontSize: "5.8pt" }}>
          {collaboration.map((c) => c.title).join("  ·  ")}
        </span>
        <span className="eyebrow text-cream-100/60" style={{ fontSize: "5.8pt" }}>
          <Text>{company.contact.website}</Text>
        </span>
      </footer>
    </Sheet>
  );
}
