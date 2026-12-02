import { variantFits } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { listProducts } from "@/server/catalog-store";

export async function resolveAddedProduct(current: StoreOrder, input: { sku: string; variant: string }) {
  const fail = (error: string) => ({ error, product: null });
  const sku = input.sku.trim().toUpperCase(); if (!sku) return fail("Elige un producto.");
  const product = (await listProducts()).find((item) => item.sku === sku), variant = input.variant.trim();
  if (!product || !product.published || !product.available) return fail("Ese producto no se puede agregar. Tiene que estar publicado y disponible.");
  if (!variantFits(product.variants, variant)) return fail(product.sizeKind === "tamano" ? "Elige el tamaño." : "Elige la talla.");
  if (current.lines.some((line) => line.sku === product.sku && (line.variant ?? "") === variant)) return fail("Ese producto ya está en el pedido. Cambia la cantidad.");
  return { error: null, product };
}
