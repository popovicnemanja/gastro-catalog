import { company } from "@/content";
import { cn } from "@/lib/cn";
import { LOGO_PATH, LOGO_VIEWBOX } from "./logoPaths";

/**
 * Logotip firme (vektorski). `size` je visina logotipa u mm.
 * tone="light" – svetao logo na tamnoj podlozi; tone="dark" – crn logo na svetloj podlozi.
 */
export function LogoMark({
  size = 24,
  tone = "light",
  className,
}: {
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  const width = (size * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height;
  return (
    <svg
      viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
      width={`${width}mm`}
      height={`${size}mm`}
      role="img"
      aria-label={`${company.name} – logo`}
      className={cn("block shrink-0", tone === "light" ? "text-cream-50" : "text-ink", className)}
    >
      <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}
