import { company } from "@/content";
import { cn } from "@/lib/cn";

/**
 * Mesto za logo. Dok logo ne stigne prikazuje se diskretan kružni okvir sa oznakom.
 * Kada logo bude spreman: postaviti company.logo.photo = { src: "/photos/firma/logo.svg", ... }.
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
  const logo = company.logo.photo;
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo.src} alt={logo.alt} style={{ height: `${size}mm` }} className={cn("w-auto", className)} />;
  }
  const color = tone === "light" ? "text-gold-300" : "text-gold-500";
  const textColor = tone === "light" ? "text-cream-50" : "text-forest-800";
  return (
    <div
      className={cn("relative grid place-items-center rounded-full", color, className)}
      style={{ width: `${size}mm`, height: `${size}mm` }}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="50" cy="50" r="44.5" fill="none" stroke="currentColor" strokeWidth="0.45" strokeDasharray="1.2 2.2" />
      </svg>
      <span className={cn("font-sans font-medium tracking-[0.32em] uppercase ph", textColor)} style={{ fontSize: `${Math.max(6, size * 0.26)}pt`, paddingLeft: "0.32em" }}>
        {company.logo.label.replace(/[[\]]/g, "")}
      </span>
    </div>
  );
}
