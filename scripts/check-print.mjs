#!/usr/bin/env node
/**
 * Provera čitljivosti teksta u dokumentima (katalog i flajer).
 *
 * Za svaki tekstualni element unutar strana (.sheet) meri:
 *  - veličinu fonta u pt (minimum za štampu: MIN_PT),
 *  - kontrast teksta prema STVARNOJ pozadini: strana se fotografiše sa sakrivenim tekstom,
 *    pa se uzorkuju pikseli ispod svakog teksta (radi i preko fotografija i prelaza).
 *
 * Pragovi (po uzoru na WCAG): tekst manji od 14 pt → kontrast ≥ 4.5:1, veći → ≥ 3:1.
 * Ilustrativni tekst u markicama (van formata) se ne proverava.
 *
 * Pre pokretanja mora raditi server (`npm run dev` ili `npm start`).
 *   npm run check:print
 *   BASE_URL=http://localhost:3001 npm run check:print
 */
import { chromium } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const MIN_PT = 6;
const PAGES = ["/katalog/digital", "/flajer/digital"];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 2 });
let failures = 0;

for (const path of PAGES) {
  try {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
  } catch {
    console.error(`Server nije dostupan na ${BASE}. Pokrenite "npm run dev".`);
    process.exit(1);
  }
  // Pregled bez uvećanja, bez isticanja placeholdera i bez pomoćnih linija.
  await page.evaluate(async () => {
    document.documentElement.dataset.phHighlight = "0";
    document.documentElement.dataset.guides = "0";
    document.documentElement.style.setProperty("--preview-zoom", "1");
    document.querySelectorAll(".screen-only").forEach((el) => (el.style.display = "none"));
    await document.fonts.ready;
  });
  await page.waitForTimeout(200);

  // 1) Tekstualni elementi: veličina, boja, pozicija.
  const items = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll(".sheet").forEach((sheet, si) => {
      const walker = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement;
        if (!el || seen.has(el) || !n.textContent.trim()) continue;
        if (el.closest("svg")) continue; // markice za sečenje (van formata)
        seen.add(el);
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        if (r.width < 1 || r.height < 1) continue;
        out.push({
          sheet: si + 1,
          text: el.textContent.trim().replace(/\s+/g, " ").slice(0, 48),
          pt: (parseFloat(cs.fontSize) * 72) / 96,
          color: cs.color,
          box: { x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height },
        });
      }
    });
    return out;
  });

  // 2) Snimak strana sa providnim tekstom → boja pozadine ispod svakog teksta.
  await page.addStyleTag({ content: ".sheet, .sheet * { color: transparent !important; text-shadow: none !important; }" });
  const shot = (await page.screenshot({ fullPage: true })).toString("base64");
  const results = await page.evaluate(
    async ({ shot, items, MIN_PT }) => {
      const img = new Image();
      img.src = "data:image/png;base64," + shot;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);
      const k = img.width / document.documentElement.scrollWidth;

      const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
      const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      // Boja teksta može biti rgb(), oklab() ili color(): canvas je pretvara u sRGB + alfa.
      const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      const parse = (s) => {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = s;
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
        return [r, g, b, a / 255];
      };

      return items.map((it) => {
        const { x, y, w, h } = it.box;
        const d = ctx.getImageData(Math.round(x * k), Math.round(y * k), Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))).data;
        const [r0, g0, b0, a = 1] = parse(it.color);
        const lums = [];
        for (let i = 0; i < d.length; i += 16) {
          const bg = [d[i], d[i + 1], d[i + 2]];
          const fg = [r0 * a + bg[0] * (1 - a), g0 * a + bg[1] * (1 - a), b0 * a + bg[2] * (1 - a)];
          lums.push(ratio(lum(fg), lum(bg)));
        }
        lums.sort((p, q) => p - q);
        const median = lums[Math.floor(lums.length / 2)];
        const worst = lums[Math.floor(lums.length * 0.1)]; // 10. percentil – najsvetliji/najtamniji delovi pozadine
        const need = it.pt >= 14 ? 3 : 4.5;
        const problems = [];
        if (it.pt < MIN_PT - 0.01) problems.push(`veličina ${it.pt.toFixed(1)} pt < ${MIN_PT} pt`);
        if (median < need) problems.push(`kontrast ${median.toFixed(2)}:1 < ${need}:1`);
        return { ...it, median, worst, need, problems };
      });
    },
    { shot, items, MIN_PT },
  );

  const bad = results.filter((r) => r.problems.length);
  failures += bad.length;
  const minPt = Math.min(...results.map((r) => r.pt));
  const minC = Math.min(...results.map((r) => r.median));
  console.log(`\n${path}: ${results.length} tekstova · najmanji ${minPt.toFixed(1)} pt · najmanji kontrast ${minC.toFixed(2)}:1`);
  for (const r of bad) console.log(`  ✗ str. ${r.sheet} „${r.text}“ – ${r.problems.join(", ")}`);
  if (process.argv.includes("--verbose")) {
    for (const r of results) console.log(`    str. ${r.sheet} ${r.pt.toFixed(1)}pt ${r.median.toFixed(2)}:1 (min ${r.worst.toFixed(2)}) „${r.text}“`);
  }
}

await browser.close();
if (failures) {
  console.log(`\n${failures} problem(a) sa čitljivošću.`);
  process.exitCode = 1;
} else {
  console.log("\n✓ Sav tekst je najmanje 6 pt i ima dovoljan kontrast.");
}
