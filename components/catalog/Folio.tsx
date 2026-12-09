import { company, documentMeta } from "@/content";
import { Text } from "@/components/primitives/Text";
import { cn } from "@/lib/cn";

/** Podnožje strane kataloga: broj strane, sekcija i naziv firme. */
export function Folio({
  page,
  section,
  tone = "light",
  className,
}: {
  page: number;
  section?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn("absolute flex items-end justify-between", className)}
      style={{ left: "var(--margin)", right: "var(--margin)", bottom: "10mm" }}
    >
      <div className="flex items-baseline gap-[3mm]">
        <span className={cn("font-serif tabular", dark ? "text-gold-300" : "text-gold-700")} style={{ fontSize: "11pt" }}>
          {String(page).padStart(2, "0")}
        </span>
        {section && (
          <span className={cn("eyebrow", dark ? "text-cream-100/60" : "text-forest-800/60")} style={{ fontSize: "5.6pt" }}>
            {section}
          </span>
        )}
      </div>
      <span className={cn("eyebrow", dark ? "text-cream-100/60" : "text-forest-800/60")} style={{ fontSize: "5.6pt" }}>
        <Text>{company.name}</Text> · {documentMeta.catalogTitle}
      </span>
    </div>
  );
}
