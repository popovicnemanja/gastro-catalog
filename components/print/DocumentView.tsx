import type { Geometry } from "@/lib/geometry";
import { PageStyle } from "./PageStyle";
import { PreviewToolbar } from "@/components/preview/PreviewToolbar";

/** Okvir dokumenta: @page veličina + traka za pregled + niz stranica. */
export function DocumentView({
  geo,
  doc,
  title,
  pageCount,
  children,
}: {
  geo: Geometry;
  doc: "katalog" | "flajer";
  title: string;
  pageCount: number;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#2a2d2b] print:bg-transparent">
      <PageStyle geo={geo} />
      <PreviewToolbar doc={doc} variant={geo.variant} title={title} pageCount={pageCount} sheetWidthMm={geo.pageW} />
      {/* items-center-safe: kad je strana šira od ekrana (veće uvećanje), poravnava se uz levu ivicu
          umesto da joj levi deo nestane van ekrana; ostatak se dohvata horizontalnim skrolom. */}
      {/* Horizontalni skrol ostaje unutar ovog okvira: stranica nikad nije šira od ekrana,
          pa mobilni browser ne smanjuje ceo prikaz (i traku sa alatima). */}
      <div className="preview-scroll overflow-x-auto overscroll-x-contain print:overflow-visible">
        <main className="preview-stack flex flex-col items-center-safe gap-[12mm] px-[3mm] py-[14mm] print:block print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}
