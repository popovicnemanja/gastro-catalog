"use client";

import { useState } from "react";
import { VARIANT_LABELS, type Variant } from "@/lib/geometry";
import { pdfHref } from "./PreviewToolbar";

export function ExportButton({ doc, variant }: { doc: "katalog" | "flajer"; variant: Variant }) {
  const [busy, setBusy] = useState(false);
  const cls =
    "rounded-sm bg-forest-900 px-3 py-1.5 text-[13px] text-cream-50 transition hover:bg-forest-700 disabled:opacity-60";
  return (
    <button
      className={cls}
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          const res = await fetch(pdfHref(doc, variant));
          if (!res.ok) throw new Error(await res.text());
          const a = document.createElement("a");
          a.href = URL.createObjectURL(await res.blob());
          a.download = `${doc}-${variant}.pdf`;
          a.click();
        } catch (e) {
          alert(`Izvoz PDF-a nije uspeo:\n${e instanceof Error ? e.message : String(e)}`);
        } finally {
          setBusy(false);
        }
      }}
    >
      {busy ? "Generišem…" : `PDF · ${VARIANT_LABELS[variant]}`}
    </button>
  );
}
