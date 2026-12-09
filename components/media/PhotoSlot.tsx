import type { Photo, PhotoSlot as Slot } from "@/content";
import { showIllustrativeLabels } from "@/content";
import { cn } from "@/lib/cn";
import { MushroomLine } from "./MushroomLine";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const cornerClass: Record<Corner, string> = {
  "top-left": "left-0 top-0",
  "top-right": "right-0 top-0",
  "bottom-left": "left-0 bottom-0",
  "bottom-right": "right-0 bottom-0",
};

/**
 * Oznaka na ilustrativnoj fotografiji – sprečava da se fotografija iz slobodnih izvora
 * predstavi kao fotografija proizvoda firme. Sadrži i autora i licencu.
 */
export function IllustrativeLabel({
  photo,
  corner = "bottom-right",
  offset = [4, 4],
}: {
  photo: Photo;
  corner?: Corner;
  /** [horizontalno, vertikalno] odstojanje od ugla u mm */
  offset?: [number, number];
}) {
  if (photo.source !== "ilustrativna" || !showIllustrativeLabels) return null;
  const [x, y] = offset;
  const style: React.CSSProperties = {};
  if (corner.includes("left")) style.marginLeft = `${x}mm`;
  else style.marginRight = `${x}mm`;
  if (corner.includes("top")) style.marginTop = `${y}mm`;
  else style.marginBottom = `${y}mm`;
  return (
    <div
      className={cn(
        "absolute z-10 flex items-center gap-[1.4mm] rounded-[0.8mm] bg-forest-950/60 px-[1.8mm] py-[0.9mm] font-sans text-cream-100/90",
        cornerClass[corner],
      )}
      style={{ ...style, fontSize: "4.9pt", letterSpacing: "0.06em", lineHeight: 1.2 }}
    >
      <span className="font-semibold uppercase tracking-[0.16em] text-gold-300">Ilustrativna fotografija · prototip</span>
      {photo.credit && (
        <span className="opacity-80">
          {photo.credit.author} · {photo.credit.license}
        </span>
      )}
    </div>
  );
}

/**
 * Mesto za fotografiju.
 *  - sa fotografijom: prikazuje je preko celog okvira (object-fit: cover)
 *  - bez fotografije: dizajnirani prazan okvir sa jasnom oznakom šta tu treba da stoji
 */
export function PhotoSlot({
  slot,
  photo,
  tone = "light",
  className,
  style,
  labelCorner = "bottom-right",
  labelOffset,
  frameInset = 4,
  iconSize = 15,
  children,
}: {
  slot?: Slot;
  /** Direktno prosleđena fotografija (npr. ilustrativna za naslovnu). Ima prednost nad slot.photo. */
  photo?: Photo;
  tone?: "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  labelCorner?: Corner;
  labelOffset?: [number, number];
  /** Odstojanje ukrasnog okvira: broj (mm) ili CSS vrednost za inset. */
  frameInset?: number | string;
  iconSize?: number;
  children?: React.ReactNode;
}) {
  const p = photo ?? slot?.photo;
  // Pozicioniranje: ako className već zadaje absolute/fixed, ne dodajemo relative.
  const pos = /\b(absolute|fixed)\b/.test(className ?? "") ? "" : "relative";

  if (p) {
    return (
      <div className={cn(pos, "overflow-hidden", className)} style={style}>
        {/* Obična <img>: u PDF ulazi originalna rezolucija bez dodatne kompresije. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.src}
          alt={p.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: p.focus ?? "50% 50%" }}
          decoding="sync"
          loading="eager"
        />
        {children}
        <IllustrativeLabel photo={p} corner={labelCorner} offset={labelOffset} />
      </div>
    );
  }

  const dark = tone === "dark";
  return (
    <div
      className={cn(pos, "overflow-hidden", dark ? "bg-forest-800" : "bg-sand-300", className)}
      style={{
        ...style,
        backgroundImage: dark
          ? "radial-gradient(120% 90% at 50% 40%, #2e3f32 0%, #1a251d 100%)"
          : "radial-gradient(120% 90% at 50% 38%, #e9dfca 0%, #d6c7aa 100%)",
      }}
    >
      <div
        className={cn("absolute border-[0.2mm]", dark ? "border-gold-400/50" : "border-gold-500/55")}
        style={{ inset: typeof frameInset === "number" ? `${frameInset}mm` : frameInset }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[8mm] text-center">
        <MushroomLine size={iconSize} className={dark ? "text-gold-300/70" : "text-gold-700/60"} />
        {slot && (
          <>
            <div className={cn("eyebrow mt-[3.5mm] ph", dark ? "text-cream-100/85" : "text-forest-800/80")}>{slot.label}</div>
            {slot.hint && (
              <div
                className={cn("mt-[1.6mm] font-sans", dark ? "text-cream-100/55" : "text-forest-800/55")}
                style={{ fontSize: "5.6pt", letterSpacing: "0.04em", lineHeight: 1.45 }}
              >
                {slot.hint}
              </div>
            )}
          </>
        )}
      </div>
      {children}
    </div>
  );
}
