import { formatCop } from "@/lib/format";
import { productMargin, type CatalogProduct } from "@/lib/catalog";
import type { ExplorerProduct } from "@/server/agent-explorer-types";

export function toExplorer(product: CatalogProduct): ExplorerProduct {
  return {
    sku: product.sku, title: product.title, category: product.category.trim() || "Sin categoría",
    price: product.price, margin: productMargin(product), published: product.published, available: product.available,
    variants: product.variants, sizeKind: product.sizeKind ?? null,
    externalRef: product.externalRef.trim(), source: "catalogo_local",
  };
}

export function filterExplorerProducts(products: ExplorerProduct[], query = "", category = "") {
  const [q, cat] = [query, category].map((value) => value.trim().toLocaleLowerCase("es"));
  return products
    .filter((product) => {
      if (cat && product.category.toLocaleLowerCase("es") !== cat) return false;
      if (!q) return true;
      const fields = [product.title, product.sku, product.category, product.externalRef, ...product.variants];
      return fields.join(" ").toLocaleLowerCase("es").includes(q);
    })
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
}

export function buildLocalExplorerBullets(results: ExplorerProduct[], query: string, category: string): string[] {
  const filters = [query ? `«${query}»` : null, category ? `categoría ${category}` : null].filter(Boolean).join(", ");
  const count = `${results.length} producto${results.length === 1 ? "" : "s"}`;
  const head = filters ? `Shortlist local con ${count} · ${filters}.` : `Shortlist local con ${count} del catálogo.`;
  const top = results[0];
  return [
    `${head} No es Dropi en vivo.`,
    top
      ? `Primero: ${top.sku} · ${top.title} · margen estimado ${formatCop(top.margin)}. No es dinero cobrado.`
      : "Sin coincidencias en el catálogo local. Buscar no cambia el catálogo.",
  ];
}
