import type { CatalogProduct } from "@/lib/catalog-types";

export function productMargin(product: Pick<CatalogProduct, "price" | "cost" | "shipping" | "commissions">) {
  return product.price - product.cost - product.shipping - product.commissions;
}

export function publicationLabel(product: Pick<CatalogProduct, "published" | "available">) {
  if (!product.available) return "No disponible";
  if (product.published) return "Publicado";
  return "Sin publicar";
}