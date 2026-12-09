#!/usr/bin/env node
/**
 * Izvoz svih PDF varijanti u folder exports/.
 * Pre pokretanja mora raditi server: `npm run dev` (ili `npm run build && npm start`).
 *
 *   npm run pdf                         → svi dokumenti, sve varijante
 *   npm run pdf -- katalog stampa       → samo katalog, varijanta za štampu
 *   BASE_URL=http://localhost:3001 npm run pdf
 */
import { mkdir, writeFile } from "node:fs/promises";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const docs = ["katalog", "flajer"];
const variants = ["digital", "stampa", "stampa-markice"];

const [onlyDoc, onlyVariant] = process.argv.slice(2);
await mkdir("exports", { recursive: true });

for (const doc of docs.filter((d) => !onlyDoc || d === onlyDoc)) {
  for (const variant of variants.filter((v) => !onlyVariant || v === onlyVariant)) {
    const url = `${BASE}/api/pdf?doc=${doc}&variant=${variant}`;
    const t = Date.now();
    let res;
    try {
      res = await fetch(url);
    } catch {
      console.error(`Server nije dostupan na ${BASE}. Pokrenite "npm run dev" u drugom terminalu.`);
      process.exit(1);
    }
    if (!res.ok) {
      console.error(`✗ ${doc}/${variant}: ${res.status} ${await res.text()}`);
      process.exitCode = 1;
      continue;
    }
    const file = `exports/${doc}-${variant}.pdf`;
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(file, buf);
    console.log(`✓ ${file}  ${(buf.length / 1024 / 1024).toFixed(1)} MB  ${Date.now() - t} ms`);
  }
}
