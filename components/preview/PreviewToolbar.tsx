"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { VARIANTS, VARIANT_LABELS, type Variant } from "@/lib/geometry";
import { cn } from "@/lib/cn";

export function pdfHref(doc: "katalog" | "flajer", variant: Variant) {
  return `/api/pdf?doc=${doc}&variant=${variant}`;
}

/** Traka za pregled u browseru – ne pojavljuje se u PDF-u (klasa screen-only). */
export function PreviewToolbar({
  doc,
  variant,
  title,
  pageCount,
}: {
  doc: "katalog" | "flajer";
  variant: Variant;
  title: string;
  pageCount: number;
}) {
  const [zoom, setZoom] = useState(0.9);
  const [ph, setPh] = useState(true);
  const [guides, setGuides] = useState(variant !== "digital");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty("--preview-zoom", String(zoom));
  }, [zoom]);
  useEffect(() => {
    document.documentElement.dataset.phHighlight = ph ? "1" : "0";
    document.documentElement.dataset.guides = guides ? "1" : "0";
  }, [ph, guides]);

  const href = (v: Variant) => `/${doc}/${v}`;

  async function exportPdf() {
    setBusy(true);
    try {
      const res = await fetch(pdfHref(doc, variant));
      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${doc}-${variant}.pdf`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (e) {
      alert(`Izvoz PDF-a nije uspeo:\n${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="screen-only sticky top-0 z-[100] border-b border-white/10 bg-[#151816]/95 text-cream-100 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-3 px-6 py-3 text-[13px]">
        <Link href="/" className="font-serif text-[19px] tracking-wide text-cream-50 hover:text-gold-300">
          ← {title}
        </Link>
        <span className="text-cream-100/50">{pageCount} {pageCount === 1 ? "strana" : pageCount < 5 ? "strane" : "strana"}</span>

        <div className="flex overflow-hidden rounded-md border border-white/15">
          {VARIANTS.map((v) => (
            <Link
              key={v}
              href={href(v)}
              className={cn("px-3 py-1.5 transition", v === variant ? "bg-gold-500 text-forest-950" : "hover:bg-white/10")}
            >
              {VARIANT_LABELS[v]}
            </Link>
          ))}
        </div>

        <label className="flex items-center gap-2">
          <span className="text-cream-100/60">Uvećanje</span>
          <input type="range" min={0.4} max={1.6} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />
          <span className="w-10 tabular-nums">{Math.round(zoom * 100)}%</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={ph} onChange={(e) => setPh(e.target.checked)} />
          <span>Istakni privremeni sadržaj</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={guides} onChange={(e) => setGuides(e.target.checked)} />
          <span>
            Pomoćne linije:{variant !== "digital" && <> <span className="text-[#ff4fa3]">format</span> /</>}{" "}
            <span className="text-[#4fc3ff]">sigurna zona 5 mm</span>
          </span>
        </label>

        <button
          onClick={exportPdf}
          disabled={busy}
          className="ml-auto rounded-md bg-cream-100 px-4 py-2 font-medium text-forest-950 transition hover:bg-gold-300 disabled:opacity-60"
        >
          {busy ? "Generišem PDF…" : `Izvezi PDF · ${VARIANT_LABELS[variant]}`}
        </button>
      </div>
    </div>
  );
}
