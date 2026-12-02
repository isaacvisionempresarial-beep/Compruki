import { formatCop } from "@/lib/format";
import type { getPublicProduct } from "@/server/catalog-store";
export function productMetaDescription(product: NonNullable<Awaited<ReturnType<typeof getPublicProduct>>>) {
  const firstHighlight = product.highlights.split(/\r?\n/).map((line) => line.trim()).find(Boolean);
  const blurb = product.description.trim() || firstHighlight || "Pagas al recibir. El pedido queda pendiente de confirmación.";
  const availability = product.available ? "Disponible" : "No disponible";
  return `${product.title}. Precio publicado ${formatCop(product.price)}. Pagas al recibir. ${availability}. ${blurb} El envío se confirma aparte. Nadie cobra aquí.`.slice(0, 300);
}
