import { company, documentMeta } from "@/content";
import { isVariant, VARIANT_LABELS } from "@/lib/geometry";
import { renderPdf } from "@/lib/pdf/render";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DOCS = {
  katalog: { format: "A4", title: documentMeta.catalogTitle },
  flajer: { format: "A5", title: `${documentMeta.flyerTitle} A5` },
} as const;

/** GET /api/pdf?doc=katalog|flajer&variant=digital|stampa|stampa-markice */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const doc = url.searchParams.get("doc") ?? "";
  const variant = url.searchParams.get("variant") ?? "digital";
  if (!(doc in DOCS) || !isVariant(variant)) {
    return new Response("Nepoznat dokument ili varijanta.", { status: 400 });
  }
  const d = DOCS[doc as keyof typeof DOCS];
  try {
    const pdf = await renderPdf({
      url: `${url.origin}/${doc}/${variant}`,
      format: d.format,
      variant,
      title: `${d.title} · ${VARIANT_LABELS[variant]}`,
      author: company.name,
    });
    return new Response(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${doc}-${variant}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (e) {
    console.error(e);
    return new Response(`Greška pri izvozu PDF-a: ${e instanceof Error ? e.message : e}`, { status: 500 });
  }
}
