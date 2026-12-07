import { listProducts } from "@/server/catalog-store-read-list"; import { readProducts } from "@/server/catalog-store-io"; import { toPublicProduct, type OrderableProduct, type PublicProduct } from "@/server/catalog-store-read-public-map"; export type { OrderableProduct, PublicProduct } from "@/server/catalog-store-read-public-map"; export async function listPublicProducts(): Promise<PublicProduct[]> { return (await listProducts()).filter((product) => product.published).map(toPublicProduct).sort((a, b) => a.title.localeCompare(b.title, "es")); } export async function listOrderableProducts(): Promise<OrderableProduct[]> {
  return (await listProducts())
    .filter((product) => product.published && product.available)
    .map((product) => ({
      sku: product.sku,
      title: product.title,
      price: product.price,
      variants: product.variants,
      sizeKind: product.sizeKind ?? null,
      warehouseCity: (product.warehouseCity ?? "").trim(),
      supplierContact: (product.supplierContact ?? "").trim(),
      stock: Math.max(0, Math.floor(Number(product.stock) || 0)),
      dropiShipGroupLabel:
        (product.dropiShipGroupLabel ?? "").trim() || (product.dropiShipGroupId ?? "").trim(),
    }))
    .sort((a, b) => a.title.localeCompare(b.title, "es"));
} export async function getPublicProduct(sku: string) { const product = (await readProducts()).find((item) => item.published && item.sku === sku.toUpperCase()); return product ? toPublicProduct(product) : null; }
