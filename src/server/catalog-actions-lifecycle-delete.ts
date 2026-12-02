import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteProduct, getCatalogProductById } from "@/server/catalog-store";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";
import { countOrdersForSku } from "@/server/order-store";
export async function runDeleteProduct(id: string): Promise<ProductLifecycleState> {
  const current = id ? await getCatalogProductById(id) : null;
  if (!current) return { error: id ? "Ese producto ya no está en el catálogo." : "No encontré ese producto.", message: null };
  const result = await deleteProduct(id, await countOrdersForSku(current.sku));
  if (result.error || !result.deleted) return { error: result.error ?? "No se pudo eliminar el producto.", message: null };
  for (const path of ["/panel/catalogo", "/panel/rentabilidad", "/tienda", ...(result.sku ? [`/panel/catalogo/${result.sku}`, `/tienda/producto/${result.sku}`] : [])]) revalidatePath(path);
  redirect("/panel/catalogo");
}
