import type { Metadata } from "next";
import { formatCop } from "@/lib/format";
import { getPublicProduct } from "@/server/catalog-store";

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const { sku } = await params;
  const product = await getPublicProduct(sku);
  if (!product) return { title: "No encontrado" };

  const firstHighlight = product.highlights.split(/\r?\n/).map((line) => line.trim()).find(Boolean);
  const blurb = product.description.trim() || firstHighlight || "Pagas al recibir. El pedido queda pendiente de confirmación.";
  const availability = product.available ? "Disponible" : "No disponible";
  const description = `${product.title}. Precio publicado ${formatCop(product.price)}. Pagas al recibir. ${availability}. ${blurb} El envío se confirma aparte. Nadie cobra aquí.`.slice(0, 300);
  const image = product.hasImage ? { images: [`/tienda/imagen/${encodeURIComponent(product.sku)}`] } : {};
  const title = `${product.title} · COMPRUKI`;

  return {
    title: product.title, description, robots: { index: false, follow: false },
    openGraph: { title, description, url: `/tienda/producto/${encodeURIComponent(product.sku)}`, ...image },
    twitter: { card: product.hasImage ? "summary_large_image" : "summary", title, description, ...image },
  };
}
