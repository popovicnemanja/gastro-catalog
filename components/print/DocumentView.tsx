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
      <PreviewToolbar doc={doc} variant={geo.variant} title={title} pageCount={pageCount} />
      <main className="preview-stack flex flex-col items-center gap-[12mm] py-[14mm] print:block print:py-0">
        {children}
      </main>
    </div>
  );
}
