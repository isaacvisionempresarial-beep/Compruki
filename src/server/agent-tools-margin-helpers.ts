import { productMargin, type CatalogProduct } from "@/lib/catalog";
import type { MarginBreakdown } from "@/server/agent-tools-margin-types";

export function rate(margin: number, price: number) {
  if (price <= 0) return null;
  return margin / price;
}

export function breakdown(product: CatalogProduct): MarginBreakdown {
  const margin = productMargin(product);
  return {
    sku: product.sku,
    title: product.title,
    price: product.price,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
    margin,
    marginRate: rate(margin, product.price),
    published: product.published,
    available: product.available,
  };
}
