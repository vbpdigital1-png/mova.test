import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { commerce } from "@/lib/commerce";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo, type ColourLink, type Sibling } from "@/components/product/ProductInfo";
import { ProductRail } from "@/components/product/ProductRail";
import type { Product } from "@/lib/commerce/types";

type Params = Promise<{ handle: string }>;

export const revalidate = 600;

export async function generateStaticParams() {
  const products = await commerce.getProducts();
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { handle } = await params;
  const p = await commerce.getProduct(handle);
  if (!p) return {};
  return {
    title: `${p.title} · ${p.colourway.name}`,
    description: p.hook,
    openGraph: { images: [{ url: p.images[0].url, alt: p.images[0].alt }] },
  };
}

function jsonLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${p.title} (${p.colourway.name})`,
    description: p.description,
    image: p.images.map((i) => i.url),
    brand: { "@type": "Brand", name: "mova" },
    color: p.colourway.name,
    offers: {
      "@type": "Offer",
      price: p.price.amount,
      priceCurrency: p.price.currencyCode,
      availability: p.variants.some((v) => v.available) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { handle } = await params;
  const product = await commerce.getProduct(handle);
  if (!product) notFound();

  const [sameColour, sameKind] = await Promise.all([
    commerce.getProducts({ colourway: product.colourway.id }),
    commerce.getProducts({ kind: product.kind }),
  ]);
  const order = { set: 0, top: 1, bottom: 2 } as const;
  const pieces: Sibling[] = [...sameColour]
    .sort((a, b) => order[a.kind] - order[b.kind])
    .map((p) => ({ handle: p.handle, kind: p.kind, title: p.title, price: p.price.amount }));
  const colours: ColourLink[] = sameKind.map((p) => ({ handle: p.handle, name: p.colourway.name, colourway: p.colourway }));
  const completeTheSet = sameColour.filter((p) => p.handle !== product.handle);
  const otherColours = sameKind.filter((p) => p.handle !== product.handle);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(product)) }} />
      <div className="md:site-container md:pt-8">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <ProductGallery images={product.images} title={product.title} />
          </div>
          <div className="px-4 md:col-span-5 md:px-0">
            <div className="md:sticky md:top-28">
              <ProductInfo product={product} pieces={pieces} colours={colours} />
            </div>
          </div>
        </div>
      </div>
      <ProductRail
        eyebrow={product.colourway.name}
        title={product.kind === "set" ? "or shop it by the piece" : "complete the set"}
        products={completeTheSet}
      />
      <div className="border-t border-line">
        <ProductRail eyebrow="same fit" title="in other colours" products={otherColours} />
      </div>
    </>
  );
}
