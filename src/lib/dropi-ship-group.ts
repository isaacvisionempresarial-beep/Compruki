import type { PublicProduct } from "@/server/catalog-store-read-public-map-types";

/** Clave de envío: mismo grupo Dropi = un envío; sin grupo = uno por SKU. */
export function dropiShipGroupKey(product: Pick<PublicProduct, "sku" | "dropiShipGroupId">): string {
  const group = (product.dropiShipGroupId ?? "").trim();
  return group ? `dropi:${group.toLocaleLowerCase("es")}` : `sku:${product.sku}`;
}

export function dropiShipGroupLabelOf(product: Pick<PublicProduct, "sku" | "dropiShipGroupId" | "dropiShipGroupLabel">): string {
  const label = (product.dropiShipGroupLabel ?? "").trim();
  if (label) return label;
  const group = (product.dropiShipGroupId ?? "").trim();
  return group || product.sku;
}

export function countDropiShipments(products: Array<Pick<PublicProduct, "sku" | "dropiShipGroupId"> | null | undefined>): number {
  const keys = new Set<string>();
  for (const product of products) {
    if (!product) continue;
    keys.add(dropiShipGroupKey(product));
  }
  return keys.size;
}

export function listPublicProductsSameDropiShip(
  products: PublicProduct[],
  current: PublicProduct,
  limit = 8,
): PublicProduct[] {
  const group = (current.dropiShipGroupId ?? "").trim().toLocaleLowerCase("es");
  if (!group) return [];
  return products
    .filter(
      (item) =>
        item.sku !== current.sku &&
        item.available &&
        (item.dropiShipGroupId ?? "").trim().toLocaleLowerCase("es") === group,
    )
    .slice(0, limit);
}
