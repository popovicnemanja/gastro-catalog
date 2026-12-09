import type { Metadata } from "next";
// Statički (ne-varijabilni) fontovi: Chromium ih u PDF ugrađuje kao TrueType subset,
// što štamparije prihvataju (varijabilni fontovi bi bili ugrađeni kao Type 3).
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/eb-garamond/500-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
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
