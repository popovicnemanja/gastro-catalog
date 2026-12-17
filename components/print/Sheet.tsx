import type { Geometry } from "@/lib/geometry";
import { cn } from "@/lib/cn";

/**
 * Jedna stranica dokumenta.
 *
 * - `background`: sloj koji se prostire do ivice bleed-a (fotografije, pune boje).
 *   Koordinate su u odnosu na bleed-box; CSS promenljiva --b = širina bleed-a.
 * - `children`: sadržaj u formatu trim (A4/A5); tekstualni blokovi poravnati na --margin,
 *   a ništa važno ne sme izaći iz tehničke sigurne zone (5 mm od ivice).
 */
export function Sheet({
  geo,
  background,
  children,
  className,
  label,
}: {
  geo: Geometry;
  background?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  /** Opis strane za markice (npr. "Naslovna"). */
  label?: string;
}) {
  const s = geo.slug;
  const b = geo.bleed;
  return (
    <section
      className="sheet"
      style={
        {
          width: `${geo.pageW}mm`,
          height: `${geo.pageH}mm`,
          "--b": `${b}mm`,
          "--margin": `${geo.margin}mm`,
          background: s > 0 ? "#fff" : undefined,
        } as React.CSSProperties
      }
    >
      <div className="absolute overflow-hidden" style={{ inset: `${s}mm` }}>
        {background}
      </div>
      <div className={cn("absolute", className)} style={{ inset: `${s + b}mm` }}>
        {children}
      </div>
      {b > 0 && <div className="trim-guide" style={{ inset: `${s + b}mm` }} />}
      <div className="safe-guide" style={{ inset: `${s + b + geo.safe}mm` }} />
      {s > 0 && <CropMarks geo={geo} label={label} />}
    </section>
  );
}

/** Markice za sečenje (crop marks) – iscrtavaju se u "slug" zoni, van bleed-a. */
function CropMarks({ geo, label }: { geo: Geometry; label?: string }) {
  const { pageW: W, pageH: H, slug: s, bleed: b } = geo;
  const t = s + b; // ivica trim-a
  const gap = b + 1; // markice počinju van bleed-a
  const len = s - 2;
  const lines: Array<[number, number, number, number]> = [];
  for (const x of [t, W - t]) {
    lines.push([x, t - gap, x, t - gap - len]);
    lines.push([x, H - t + gap, x, H - t + gap + len]);
  }
  for (const y of [t, H - t]) {
    lines.push([t - gap, y, t - gap - len, y]);
    lines.push([W - t + gap, y, W - t + gap + len, y]);
  }
  return (
    <svg className="absolute inset-0 z-40" width={`${W}mm`} height={`${H}mm`} viewBox={`0 0 ${W} ${H}`} aria-hidden>
      {lines.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000" strokeWidth={0.1} />
      ))}
      <text x={t} y={H - 2.5} fontSize={2.1} fontFamily="Inter Tight, sans-serif" fill="#000">
        {`${geo.format} ${geo.trimW}×${geo.trimH} mm · bleed ${b} mm${label ? ` · ${label}` : ""}`}
      </text>
    </svg>
  );
}
