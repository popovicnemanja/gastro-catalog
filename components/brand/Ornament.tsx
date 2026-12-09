import { cn } from "@/lib/cn";

/** Diskretni zlatni ornament: tanka linija sa rombom u sredini. */
export function Ornament({
  width = 34,
  className,
  align = "center",
}: {
  width?: number;
  className?: string;
  align?: "center" | "left";
}) {
  const half = width / 2;
  return (
    <svg
      viewBox={`0 0 ${width} 4`}
      width={`${width}mm`}
      height="4mm"
      className={cn("block text-gold-400", align === "center" && "mx-auto", className)}
      aria-hidden
    >
      {align === "center" ? (
        <>
          <line x1="0" y1="2" x2={half - 2.2} y2="2" stroke="currentColor" strokeWidth="0.22" />
          <line x1={half + 2.2} y1="2" x2={width} y2="2" stroke="currentColor" strokeWidth="0.22" />
          <rect x={half - 0.9} y={1.1} width="1.8" height="1.8" transform={`rotate(45 ${half} 2)`} fill="none" stroke="currentColor" strokeWidth="0.22" />
        </>
      ) : (
        <>
          <rect x={0.4} y={1.1} width="1.8" height="1.8" transform="rotate(45 1.3 2)" fill="currentColor" />
          <line x1="3.6" y1="2" x2={width} y2="2" stroke="currentColor" strokeWidth="0.22" />
        </>
      )}
    </svg>
  );
}

/** Tanka linija (hairline) u mm. */
export function Rule({ className }: { className?: string }) {
  return <div className={cn("h-0 border-t-[0.2mm]", className)} />;
}
