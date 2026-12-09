import type { Geometry } from "@/lib/geometry";

/** Postavlja tačnu veličinu PDF stranice (@page) za izabrani format i varijantu. */
export function PageStyle({ geo }: { geo: Geometry }) {
  return (
    <style>{`@page { size: ${geo.pageW}mm ${geo.pageH}mm; margin: 0; }`}</style>
  );
}
