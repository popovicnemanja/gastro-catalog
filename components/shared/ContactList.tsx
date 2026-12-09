import { company } from "@/content";
import { Text } from "@/components/primitives/Text";
import { cn } from "@/lib/cn";

const rows = [
  { key: "phone", label: "Telefon" },
  { key: "email", label: "E-mail" },
  { key: "address", label: "Adresa" },
  { key: "website", label: "Web" },
] as const;

export function ContactList({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const onDark = tone === "dark";
  return (
    <dl className={cn("grid grid-cols-[auto_1fr] items-baseline gap-x-[5mm] gap-y-[2.4mm]", className)}>
      {rows.map((r) => (
        <div key={r.key} className="contents">
          <dt className={cn("eyebrow", onDark ? "text-gold-300" : "text-gold-700")} style={{ fontSize: "5.6pt" }}>
            {r.label}
          </dt>
          <dd className={cn("font-sans", onDark ? "text-cream-50" : "text-forest-900")} style={{ fontSize: "8.4pt", fontWeight: 400, letterSpacing: "0.02em" }}>
            <Text>{company.contact[r.key]}</Text>
          </dd>
        </div>
      ))}
    </dl>
  );
}
