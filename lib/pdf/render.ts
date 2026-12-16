import { chromium, type Browser } from "playwright-core";
import { PDFDocument, PDFName } from "pdf-lib";
import { geometry, MM_TO_PT, type FormatId, type Variant } from "@/lib/geometry";

/**
 * PDF izvoz preko Chromium-a (Playwright):
 *  - ista HTML/CSS stranica kao u pregledu → identičan raspored
 *  - tekst ostaje vektorski, fontovi se ugrađuju (subset)
 *  - fotografije ulaze u originalnoj rezoluciji
 * Nakon izvoza pdf-lib upisuje TrimBox/BleedBox (štampa) i metapodatke.
 */

let browserPromise: Promise<Browser> | null = null;

function getBrowser() {
  if (!browserPromise) {
    browserPromise = chromium
      .launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
      .catch((e) => {
        browserPromise = null;
        // Važno: "npx playwright install" bi instalirao Chromium za NAJNOVIJI Playwright,
        // a ne za verziju playwright-core iz projekta – zato uvek "npm run pdf:browser".
        throw new Error(
          `Chromium za PDF izvoz nije pronađen.\n` +
            `Pokrenite: npm run pdf:browser  (isto što i: npx playwright-core install chromium)\n` +
            `Na Linux serveru po potrebi: npx playwright-core install --with-deps chromium\n` +
            `Ili postavite CHROMIUM_PATH na putanju do postojećeg Chromium/Chrome programa.\n\n${e}`,
        );
      });
  }
  return browserPromise;
}

export interface RenderOptions {
  url: string;
  format: FormatId;
  variant: Variant;
  title: string;
  author: string;
}

export async function renderPdf({ url, format, variant, title, author }: RenderOptions): Promise<Uint8Array> {
  const geo = geometry(format, variant);
  const browser = await getBrowser();
  const context = await browser.newContext({ deviceScaleFactor: 1 });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
    await page.emulateMedia({ media: "print" });
    // Sačekaj fontove i sve fotografije (u punoj rezoluciji).
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; }),
        ),
      );
    });
    // Chromium zaokružuje veličinu strane na cele piksele (npr. A5 → 420 × 594.96 pt).
    // Zato renderujemo na stranu veću za 1 mm, a zatim u finalize() postavljamo
    // MediaBox na TAČNE dimenzije u mm (sadržaj je poravnat uz gornji levi ugao).
    const raw = await page.pdf({
      preferCSSPageSize: false,
      printBackground: true,
      width: `${geo.pageW + 1}mm`,
      height: `${geo.pageH + 1}mm`,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      tagged: true,
    });
    return await finalize(raw, geo, title, author);
  } finally {
    await context.close();
  }
}

async function finalize(raw: Uint8Array, geo: ReturnType<typeof geometry>, title: string, author: string) {
  const pdf = await PDFDocument.load(raw);
  pdf.setTitle(title);
  pdf.setAuthor(author);
  pdf.setSubject(`${geo.format} · ${geo.variant}`);
  pdf.setCreator("gastro-catalog (Next.js + Chromium)");
  pdf.setProducer("Chromium / pdf-lib");

  const W = geo.pageW * MM_TO_PT; // tačna širina strane (pt)
  const H = geo.pageH * MM_TO_PT;
  const bleedInset = geo.slug * MM_TO_PT; // BleedBox = trim + bleed
  const trimInset = (geo.slug + geo.bleed) * MM_TO_PT;
  const r = (n: number) => Math.round(n * 1000) / 1000;

  for (const page of pdf.getPages()) {
    const { height: rawH } = page.getSize();
    const y0 = rawH - H; // sadržaj počinje od vrha strane
    const box = (inset: number) => pdf.context.obj([r(inset), r(y0 + inset), r(W - inset), r(y0 + H - inset)]);
    page.node.set(PDFName.of("MediaBox"), box(0));
    page.node.set(PDFName.of("CropBox"), box(0));
    page.node.set(PDFName.of("BleedBox"), box(bleedInset));
    page.node.set(PDFName.of("TrimBox"), box(trimInset));
    page.node.delete(PDFName.of("ArtBox"));
  }
  return pdf.save({ useObjectStreams: false });
}
