import { readProducts } from "@/server/catalog-store-io";
export async function findMediaProduct(sku: string, publishedOnly: boolean) {
  const product = (await readProducts()).find((item) => item.sku === sku.toUpperCase());
  return product && (!publishedOnly || product.published) ? product : null;
}
