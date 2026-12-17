import { cn } from "@/lib/cn";
import { MUSHROOMS_PATH, MUSHROOMS_VIEWBOX } from "./logoPaths";

/**
 * Vodeni žig: pečurke i linija tla iz logotipa, u bež boji.
 * Postavlja se apsolutno (u mm, u odnosu na stranu); linija tla može izaći preko ivice.
 * tone="light" – na svetloj podlozi; tone="dark" – na crnoj podlozi.
 */
export function MushroomWatermark({
  width,
  right = 0,
  bottom = 0,
  tone = "light",
  className,
}: {
  /** Širina crteža u mm. */
  width: number;
  /** Rastojanje od desne ivice strane (mm, može biti negativno). */
  right?: number;
  /** Rastojanje od donje ivice strane (mm). */
  bottom?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  const height = (width * MUSHROOMS_VIEWBOX.height) / MUSHROOMS_VIEWBOX.width;
  return (
    <svg
      viewBox={`0 0 ${MUSHROOMS_VIEWBOX.width} ${MUSHROOMS_VIEWBOX.height}`}
      width={`${width}mm`}
      height={`${height}mm`}
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{
        right: `${right}mm`,
        bottom: `${bottom}mm`,
        color: "#c8aa7d",
        opacity: tone === "light" ? 0.25 : 0.15,
      }}
    >
      <path fill="currentColor" fillRule="evenodd" d={MUSHROOMS_PATH} />
    </svg>
  );
}
