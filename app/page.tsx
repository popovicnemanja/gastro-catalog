import Link from "next/link";
import { catalogPages, catalogPlannedPages, company, illustrativePhotos } from "@/content";
import { VARIANTS, VARIANT_LABELS } from "@/lib/geometry";
import { Ornament } from "@/components/brand/Ornament";
import { LogoMark } from "@/components/brand/LogoMark";
import { Text } from "@/components/primitives/Text";
import { ExportButton } from "@/components/preview/ExportButton";

const docHref = (doc: string, v: string) => `/${doc}/${v}`;

const palette = [
  { name: "Šumsko zelena", token: "forest-900", hex: "#1A251D" },
  { name: "Duboka šuma", token: "forest-700", hex: "#2E3F32" },
  { name: "Maslinasta", token: "olive-600", hex: "#5F6640" },
  { name: "Mahovina", token: "olive-300", hex: "#A9AA82" },
  { name: "Topla krem", token: "cream-100", hex: "#F4EEE2" },
  { name: "Lan", token: "cream-200", hex: "#EBE3D2" },
  { name: "Bež", token: "sand-300", hex: "#DCCFB6" },
  { name: "Zemlja", token: "earth-600", hex: "#7A5C43" },
  { name: "Zlato", token: "gold-500", hex: "#A88A55" },
];

const docs = [
  {
    id: "katalog",
    title: "Katalog proizvoda",
    meta: `A4 uspravno · faza 1: ${catalogPages.length} strane (naslovna + uzorak strane proizvoda)`,
  },
  { id: "flajer", title: "Flajer", meta: "A5 uspravno · obostrana štampa" },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-cream-100 text-forest-900">
      <header className="bg-forest-900 text-cream-100">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-8 py-12">
          <LogoMark size={22} />
          <div>
            <div className="eyebrow text-gold-300" style={{ fontSize: "10px" }}>Prodajni materijali · pregled dizajna</div>
            <h1 className="display mt-2 text-[44px] uppercase tracking-[0.06em] text-cream-50">
              <Text>{company.name}</Text>
            </h1>
            <p className="mt-1 font-serif text-[22px] italic text-cream-100/80">{company.tagline}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-8 py-14">
        <section className="grid gap-8 md:grid-cols-2">
          {docs.map((d) => (
            <div key={d.id} className="rounded-sm border border-forest-900/10 bg-cream-50 p-8 shadow-[0_1px_0_rgba(0,0,0,.04)]">
              <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>{d.meta}</div>
              <h2 className="display mt-3 text-[34px]">{d.title}</h2>
              <Ornament width={30} align="left" className="my-5 text-gold-500" />
              <div className="eyebrow mb-2 text-forest-800/60" style={{ fontSize: "9.5px" }}>Pregled u browseru</div>
              <div className="flex flex-wrap gap-2">
                {VARIANTS.map((v) => (
                  <Link key={v} href={docHref(d.id, v)} className="rounded-sm border border-forest-900/20 px-3 py-1.5 text-[13px] hover:border-gold-500 hover:bg-cream-200">
                    {VARIANT_LABELS[v]}
                  </Link>
                ))}
              </div>
              <div className="eyebrow mb-2 mt-6 text-forest-800/60" style={{ fontSize: "9.5px" }}>Izvoz u PDF</div>
              <div className="flex flex-wrap gap-2">
                {VARIANTS.map((v) => (
                  <ExportButton key={v} doc={d.id} variant={v} />
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="mt-16 grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>Vizuelni identitet</div>
            <h2 className="display mt-3 text-[30px]">Paleta boja</h2>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {palette.map((c) => (
                <div key={c.token} className="overflow-hidden rounded-sm border border-forest-900/10 bg-cream-50">
                  <div className="h-16" style={{ background: c.hex }} />
                  <div className="px-3 py-2">
                    <div className="text-[13px]">{c.name}</div>
                    <div className="text-[11px] text-forest-800/60">{c.hex} · {c.token}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>Tipografija</div>
            <h2 className="display mt-3 text-[30px]">EB Garamond & Jost</h2>
            <div className="mt-6 space-y-5 rounded-sm border border-forest-900/10 bg-cream-50 p-6">
              <div>
                <div className="font-serif text-[40px] leading-none">Vrganji iz šume</div>
                <div className="mt-1 text-[11px] text-forest-800/60">Naslovi – EB Garamond</div>
              </div>
              <div>
                <div className="font-serif text-[22px] italic">Čista, đurđevak, šumski žir – ČĆŠŽĐ</div>
                <div className="mt-1 text-[11px] text-forest-800/60">Brend poruke – EB Garamond italic</div>
              </div>
              <div>
                <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>Specifikacija · pakovanje · gramaža</div>
                <p className="mt-2 text-[14px] font-light leading-relaxed">
                  Opisi, specifikacije i kontakt – Jost. Č ć š ž đ — čokoladni šumski žir, đak, ćošak.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>Sledeća faza</div>
            <h2 className="display mt-3 text-[30px]">Planirane strane kataloga</h2>
            <ul className="mt-4 space-y-2 text-[15px]">
              {catalogPlannedPages.map((p) => (
                <li key={p} className="flex gap-3 border-b border-forest-900/10 pb-2">
                  <span className="text-gold-500">◇</span> {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow text-gold-700" style={{ fontSize: "10px" }}>Fotografije</div>
            <h2 className="display mt-3 text-[30px]">Ilustrativne – samo za prototip</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-forest-900/80">
              Ove fotografije su preuzete sa Wikimedia Commons pod slobodnim licencama i <strong>ne prikazuju proizvode firme</strong>.
              U pregledu i PDF-u nose oznaku „Ilustrativna fotografija · prototip“. Mesta za fotografije proizvoda i ambalaže
              ostaju prazni okviri dok ne stignu stvarne fotografije.
            </p>
            <ul className="mt-4 space-y-2 text-[13px]">
              {illustrativePhotos.map((p) => (
                <li key={p.src} className="border-b border-forest-900/10 pb-2">
                  {p.alt} — {p.credit?.author}, {p.credit?.license} ·{" "}
                  <a className="underline decoration-gold-500 underline-offset-2" href={p.credit?.url} target="_blank" rel="noreferrer">
                    izvor
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
