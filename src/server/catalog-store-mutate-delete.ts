import { existsSync, unlinkSync } from "node:fs";
import { readProducts, writeProducts } from "@/server/catalog-store-io";
import {
  localAssetPath,
  removeAllProductMedia,
} from "@/server/product-media";

export async function deleteProduct(id: string, relatedOrderCount: number) {
  const products = await readProducts();
  const current = products.find((product) => product.id === id);
  if (!current) return { error: "Ese producto ya no está en el catálogo.", deleted: false as const, orderCount: 0 };

  const orderCount = Math.max(0, Math.floor(relatedOrderCount));
  if (orderCount > 0) {
    return {
      error:
        orderCount === 1
          ? "Hay 1 pedido con este producto. No se puede eliminar; márcalo como no disponible."
          : `Hay ${orderCount} pedidos con este producto. No se puede eliminar; márcalo como no disponible.`,
      deleted: false as const,
      orderCount,
    };
  }

  await writeProducts(products.filter((product) => product.id !== current.id));
  try {
    await removeAllProductMedia(current.id);
  } catch {
    // Si el bucket aún no existe, al menos limpia disco local.
  }
  for (const asset of current.assets) {
    const local = localAssetPath(current.id, asset.id);
    if (local && existsSync(local)) unlinkSync(local);
  }
  const cover = localAssetPath(current.id, "portada");
  if (cover && existsSync(cover)) unlinkSync(cover);
  return { error: null, deleted: true as const, orderCount: 0, sku: current.sku };
}