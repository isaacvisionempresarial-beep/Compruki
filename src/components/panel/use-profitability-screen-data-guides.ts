import type { CatalogProduct } from "@/lib/catalog";

export function profitabilityGuidesFromProducts(products: CatalogProduct[]) {
  return {
    guides: products.map((product) => ({
      sku: product.sku,
      variants: product.variants,
      sizeKind: product.sizeKind ?? null,
    })),
    priceGuides: products.map((product) => ({ sku: product.sku, price: product.price })),
    costGuides: products.map((product) => ({
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    })),
  };
}
