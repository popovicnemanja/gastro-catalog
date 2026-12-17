import type { Metadata } from "next";
// Statički (ne-varijabilni) fontovi: Chromium ih u PDF ugrađuje kao TrueType subset,
// što štamparije prihvataju (varijabilni fontovi bi bili ugrađeni kao Type 3).
import "@fontsource/inter-tight/300.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "@fontsource/inter-tight/600.css";
import "./globals.css";
import { company } from "@/content";

export const metadata: Metadata = {
  title: `${company.name} · Katalog i flajer`,
  description: "Pregled prodajnih materijala – katalog i A5 flajer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn">
      <body>{children}</body>
    </html>
  );
}
