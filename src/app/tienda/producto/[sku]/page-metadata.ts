import type { Metadata } from "next";
import { productMetaDescription } from "@/app/tienda/producto/[sku]/page-metadata-description";
import { getPublicProduct } from "@/server/catalog-store";
export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const product = await getPublicProduct((await params).sku);
  if (!product) return { title: "No encontrado" };
  const description = productMetaDescription(product);
  const image = product.hasImage ? { images: [`/tienda/imagen/${encodeURIComponent(product.sku)}`] } : {}, title = `${product.title} · COMPRUKI`;
  return {
    title: product.title, description, robots: { index: false, follow: false },
    openGraph: { title, description, url: `/tienda/producto/${encodeURIComponent(product.sku)}`, ...image },
    twitter: { card: product.hasImage ? "summary_large_image" : "summary", title, description, ...image },
  };
}
