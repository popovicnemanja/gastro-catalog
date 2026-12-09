import { notFound } from "next/navigation";
import { catalogPages, company, documentMeta } from "@/content";
import { geometry, isVariant, VARIANTS } from "@/lib/geometry";
import { DocumentView } from "@/components/print/DocumentView";
import { CoverPage } from "@/components/catalog/CoverPage";
import { ProductPage } from "@/components/catalog/ProductPage";

export const dynamicParams = false;
export const generateStaticParams = () => VARIANTS.map((variant) => ({ variant }));
export const metadata = { title: `${documentMeta.catalogTitle} · ${company.name}` };

export default async function CatalogPage({ params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params;
  if (!isVariant(variant)) notFound();
  const geo = geometry("A4", variant);

  return (
    <DocumentView geo={geo} doc="katalog" title={documentMeta.catalogTitle} pageCount={catalogPages.length}>
      {catalogPages.map((page, i) => {
        const n = i + 1;
        switch (page.kind) {
          case "cover":
            return <CoverPage key={i} geo={geo} />;
          case "product":
            return <ProductPage key={i} geo={geo} productId={page.productId} pageNumber={n} section={page.section} />;
        }
      })}
    </DocumentView>
  );
}
