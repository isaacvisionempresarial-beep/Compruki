import { readProducts } from "@/server/catalog-store-io";

export async function listProducts() {
  return (await readProducts()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.title.localeCompare(b.title, "es"));
}

export async function getProductBySku(sku: string) {
  const normalized = sku.trim().toUpperCase();
  if (!normalized) return null;
  const products = await readProducts();
  return products.find((product) => product.sku === normalized) ?? null;
}

export async function listSizeGuides() {
  return (await listProducts()).map((product) => ({
    sku: product.sku,
    variants: product.variants,
    sizeKind: product.sizeKind ?? null,
  }));
}

export async function listCostGuides() {
  return (await listProducts()).map((product) => ({
    sku: product.sku,
    cost: product.cost,
    shipping: product.shipping,
    commissions: product.commissions,
  }));
}

export async function listPriceGuides() {
  return (await listProducts()).map((product) => ({ sku: product.sku, price: product.price }));
}

export async function getCatalogProduct(sku: string) {
  return (await readProducts()).find((product) => product.sku === sku.toUpperCase()) ?? null;
}

export async function getCatalogProductById(id: string) {
  return (await readProducts()).find((product) => product.id === id) ?? null;
}