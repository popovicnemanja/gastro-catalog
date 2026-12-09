import { notFound } from "next/navigation";
import { company, documentMeta } from "@/content";
import { geometry, isVariant, VARIANTS } from "@/lib/geometry";
import { DocumentView } from "@/components/print/DocumentView";
import { FlyerFront } from "@/components/flyer/FlyerFront";
import { FlyerBack } from "@/components/flyer/FlyerBack";

export const dynamicParams = false;
export const generateStaticParams = () => VARIANTS.map((variant) => ({ variant }));
export const metadata = { title: `${documentMeta.flyerTitle} A5 · ${company.name}` };

export default async function FlyerPage({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (!isVariant(variant)) notFound();
  const geo = geometry("A5", variant);
  return (
    <DocumentView geo={geo} doc="flajer" title={`${documentMeta.flyerTitle} A5 · obostrani`} pageCount={2}>
      <FlyerFront geo={geo} />
      <FlyerBack geo={geo} />
    </DocumentView>
  );
}
