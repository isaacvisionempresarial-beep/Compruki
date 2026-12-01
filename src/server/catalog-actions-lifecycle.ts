"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { deleteProduct, getCatalogProductById } from "@/server/catalog-store";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";
import { countOrdersForSku } from "@/server/order-store";

export { deactivateProductAction } from "@/server/catalog-actions-lifecycle-deactivate";

export async function deleteProductAction(_state: ProductLifecycleState, formData: FormData): Promise<ProductLifecycleState> {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "catalog_manage")) return { error: access ? "Tu rol no permite eliminar productos." : "Tu sesión no permite cambiar el catálogo.", message: null };

  const id = String(formData.get("id") ?? "").trim();
  const current = id ? await getCatalogProductById(id) : null;
  if (!current) return { error: id ? "Ese producto ya no está en el catálogo." : "No encontré ese producto.", message: null };

  const result = await deleteProduct(id, await countOrdersForSku(current.sku));
  if (result.error || !result.deleted) return { error: result.error ?? "No se pudo eliminar el producto.", message: null };

  for (const path of ["/panel/catalogo", "/panel/rentabilidad", "/tienda", ...(result.sku ? [`/panel/catalogo/${result.sku}`, `/tienda/producto/${result.sku}`] : [])]) revalidatePath(path);
  redirect("/panel/catalogo");
}
