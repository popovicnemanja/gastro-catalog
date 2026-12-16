"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { VARIANTS, VARIANT_LABELS, type Variant } from "@/lib/geometry";
import { cn } from "@/lib/cn";

export function pdfHref(doc: "katalog" | "flajer", variant: Variant) {
  return `/api/pdf?doc=${doc}&variant=${variant}`;
}

/** Najveće podrazumevano uvećanje (desktop) – kao do sada. */
const MAX_FIT_ZOOM = 0.9;
const MIN_ZOOM = 0.25;
const MAX_ZOOM = 1.6;
const PX_PER_MM = 96 / 25.4;

/** Uvećanje pri kome cela strana staje u širinu prozora (uz bočni razmak). */
function fitZoom(sheetWidthMm: number) {
  const vw = document.documentElement.clientWidth;
  const gutter = vw < 640 ? 24 : 64;
  const z = (vw - gutter) / (sheetWidthMm * PX_PER_MM);
  return Math.max(MIN_ZOOM, Math.min(MAX_FIT_ZOOM, Math.floor(z * 100) / 100));
}

// useLayoutEffect u browseru (bez treptanja pri prvom prikazu), useEffect na serveru.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Traka za pregled u browseru – ne pojavljuje se u PDF-u (klasa screen-only).
 *  - desktop (≥ 1024 px): sve kontrole u jednom redu, kao ranije
 *  - telefon i tablet: jedan kompaktan red (nazad · varijanta · podešavanja · PDF),
 *    a uvećanje i prekidači su u panelu „Podešavanja“.
 */
export function PreviewToolbar({
  doc,
  variant,
  title,
  pageCount,
  sheetWidthMm,
}: {
  doc: "katalog" | "flajer";
  variant: Variant;
  title: string;
  pageCount: number;
  /** Širina strane u mm (sa bleed-om i markicama) – za prilagođavanje širini ekrana. */
  sheetWidthMm: number;
}) {
  const router = useRouter();
  const [zoom, setZoom] = useState(MAX_FIT_ZOOM);
  const [fit, setFit] = useState(true);
  const [ph, setPh] = useState(true);
  const [guides, setGuides] = useState(variant !== "digital");
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);

  // Režim „prilagodi širini“: računa se odmah i pri svakoj promeni veličine prozora.
  useIsoLayoutEffect(() => {
    if (!fit) return;
    const update = () => setZoom(fitZoom(sheetWidthMm));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [fit, sheetWidthMm]);

  useIsoLayoutEffect(() => {
    document.documentElement.style.setProperty("--preview-zoom", String(zoom));
  }, [zoom]);
  useEffect(() => {
    document.documentElement.dataset.phHighlight = ph ? "1" : "0";
    document.documentElement.dataset.guides = guides ? "1" : "0";
  }, [ph, guides]);

  const href = (v: Variant) => `/${doc}/${v}`;
  const setManualZoom = useCallback((z: number) => {
    setFit(false);
    setZoom(z);
  }, []);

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
      // Oslobađanje tek posle preuzimanja (odmah posle click() neki browseri prekinu preuzimanje).
      setTimeout(() => URL.revokeObjectURL(a.href), 30_000);
    } catch (e) {
      alert(`Izvoz PDF-a nije uspeo:\n${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setBusy(false);
    }
  }

  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300";
  const shortTitle = doc === "katalog" ? "Katalog" : "Flajer";

  const zoomControl = (where: "m" | "d") => (
    <div className="flex items-center gap-2">
      <label htmlFor={`preview-zoom-${where}`} className="text-cream-100/70">
        Uvećanje
      </label>
      <input
        id={`preview-zoom-${where}`}
        type="range"
        min={MIN_ZOOM}
        max={MAX_ZOOM}
        step={0.05}
        value={zoom}
        onChange={(e) => setManualZoom(Number(e.target.value))}
        className="w-28 accent-gold-400 lg:w-32"
      />
      <span className="w-10 tabular-nums">{Math.round(zoom * 100)}%</span>
      <button
        type="button"
        onClick={() => setFit(true)}
        aria-pressed={fit}
        className={cn(
          "rounded border px-2 py-1 transition",
          fit ? "border-gold-400 text-gold-300" : "border-white/20 hover:bg-white/10",
          focus,
        )}
      >
        Prilagodi
      </button>
    </div>
  );

  const toggles = (
    <>
      <label className="flex cursor-pointer items-center gap-2">
        <input type="checkbox" className="size-4 accent-gold-400" checked={ph} onChange={(e) => setPh(e.target.checked)} />
        <span>Istakni privremeni sadržaj</span>
      </label>
      <label className="flex cursor-pointer items-center gap-2">
        <input type="checkbox" className="size-4 accent-gold-400" checked={guides} onChange={(e) => setGuides(e.target.checked)} />
        <span>
          Pomoćne linije:{variant !== "digital" && <> <span className="text-[#ff4fa3]">format</span> /</>}{" "}
          <span className="text-[#4fc3ff]">sigurna zona 5 mm</span>
        </span>
      </label>
    </>
  );

  return (
    <div className="screen-only sticky top-0 z-[100] border-b border-white/10 bg-[#151816]/95 text-cream-100 backdrop-blur">
      {/* ───────── Telefon i tablet ───────── */}
      <div className="lg:hidden">
        <div className="flex h-[52px] items-center gap-2 px-3 text-[14px]">
          <Link
            href="/"
            aria-label={`Nazad na pregled – ${title}`}
            className={cn("shrink-0 rounded px-1 font-serif text-[18px] text-cream-50", focus)}
          >
            ← {shortTitle}
          </Link>
          <label htmlFor="variant-select" className="sr-only">
            Varijanta
          </label>
          <select
            id="variant-select"
            value={variant}
            onChange={(e) => router.push(href(e.target.value as Variant))}
            className={cn("h-9 min-w-0 flex-1 rounded-md border border-white/15 bg-[#1f2420] px-2 text-[14px] text-cream-50", focus)}
          >
            {VARIANTS.map((v) => (
              <option key={v} value={v}>
                {VARIANT_LABELS[v]}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="preview-settings"
            aria-label="Podešavanja pregleda"
            className={cn("grid size-9 shrink-0 place-items-center rounded-md border border-white/15", open && "bg-white/10", focus)}
          >
            <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" />
              <circle cx="7" cy="5" r="1.8" fill="#151816" />
              <circle cx="13" cy="10" r="1.8" fill="#151816" />
              <circle cx="9" cy="15" r="1.8" fill="#151816" />
            </svg>
          </button>
          <button
            type="button"
            onClick={exportPdf}
            disabled={busy}
            aria-label={`Izvezi PDF · ${VARIANT_LABELS[variant]}`}
            className={cn("h-9 shrink-0 rounded-md bg-cream-100 px-3 font-medium text-forest-950 disabled:opacity-60", focus)}
          >
            {busy ? "…" : "PDF"}
          </button>
        </div>
        {open && (
          <div id="preview-settings" className="flex flex-col gap-3 border-t border-white/10 px-4 py-3 text-[14px]">
            <div className="text-cream-100/70">
              {title} · {pageCount} {pageCount === 1 ? "strana" : pageCount < 5 ? "strane" : "strana"}
            </div>
            {zoomControl("m")}
            {toggles}
          </div>
        )}
      </div>

      {/* ───────── Desktop ───────── */}
      <div className="mx-auto hidden max-w-[1400px] flex-wrap items-center gap-x-6 gap-y-3 px-6 py-3 text-[13px] lg:flex">
        <Link href="/" className={cn("rounded font-serif text-[19px] tracking-wide text-cream-50 hover:text-gold-300", focus)}>
          ← {title}
        </Link>
        <span className="text-cream-100/60">
          {pageCount} {pageCount === 1 ? "strana" : pageCount < 5 ? "strane" : "strana"}
        </span>

        <div className="flex overflow-hidden rounded-md border border-white/15">
          {VARIANTS.map((v) => (
            <Link
              key={v}
              href={href(v)}
              aria-current={v === variant ? "page" : undefined}
              className={cn("px-3 py-1.5 transition", v === variant ? "bg-gold-500 text-forest-950" : "hover:bg-white/10", focus)}
            >
              {VARIANT_LABELS[v]}
            </Link>
          ))}
        </div>

        {zoomControl("d")}
        {toggles}

        <button
          type="button"
          onClick={exportPdf}
          disabled={busy}
          className={cn("ml-auto rounded-md bg-cream-100 px-4 py-2 font-medium text-forest-950 transition hover:bg-gold-300 disabled:opacity-60", focus)}
        >
          {busy ? "Generišem PDF…" : `Izvezi PDF · ${VARIANT_LABELS[variant]}`}
        </button>
      </div>
    </div>
  );
}
