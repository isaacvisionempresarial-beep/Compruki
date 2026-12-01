import { formatCop } from "@/lib/format";
import { productMargin, type CatalogProduct } from "@/lib/catalog";
import type { ExplorerProduct } from "@/server/agent-explorer-types";

export function toExplorer(product: CatalogProduct): ExplorerProduct {
  return {
    sku: product.sku,
    title: product.title,
    category: product.category.trim() || "Sin categoría",
    price: product.price,
    margin: productMargin(product),
    published: product.published,
    available: product.available,
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
    externalRef: product.externalRef.trim(),
    source: "catalogo_local",
  };
}

export function filterExplorerProducts(products: ExplorerProduct[], query = "", category = "") {
  const q = query.trim().toLocaleLowerCase("es");
  const cat = category.trim().toLocaleLowerCase("es");
  return products
    .filter((product) => {
      if (cat && product.category.toLocaleLowerCase("es") !== cat) return false;
      if (!q) return true;
      const haystack = [product.title, product.sku, product.category, product.externalRef, ...product.variants]
        .join(" ")
        .toLocaleLowerCase("es");
      return haystack.includes(q);
    })
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export function buildLocalExplorerBullets(results: ExplorerProduct[], query: string, category: string): string[] {
  const filters = [query ? `«${query}»` : null, category ? `categoría ${category}` : null].filter(Boolean).join(", ");
  const bullets = [
    filters
      ? `Shortlist local con ${results.length} producto${results.length === 1 ? "" : "s"} · ${filters}. No es Dropi en vivo.`
      : `Shortlist local con ${results.length} producto${results.length === 1 ? "" : "s"} del catálogo. No es Dropi en vivo.`,
  ];
  if (results[0]) {
    bullets.push(
      `Primero: ${results[0].sku} · ${results[0].title} · margen estimado ${formatCop(results[0].margin)}. No es dinero cobrado.`,
    );
  } else {
    bullets.push("Sin coincidencias en el catálogo local. Buscar no cambia el catálogo.");
  }
  return bullets;
}
