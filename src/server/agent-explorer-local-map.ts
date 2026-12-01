import { productMargin, type CatalogProduct } from "@/lib/catalog";
import type { ExplorerProduct } from "@/server/agent-explorer-types";

export { buildLocalExplorerBullets } from "@/server/agent-explorer-local-bullets";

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
