"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { deleteProduct, getCatalogProductById } from "@/server/catalog-store";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";
import { countOrdersForSku } from "@/server/order-store";

export { deactivateProductAction } from "@/server/catalog-actions-lifecycle-deactivate";

export async function deleteProductAction(
  _state: ProductLifecycleState,
  formData: FormData,
): Promise<ProductLifecycleState> {
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite cambiar el catálogo.", message: null };
  }

  if (!hasPermission(access, "catalog_manage")) {
    return { error: "Tu rol no permite eliminar productos.", message: null };
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "No encontré ese producto.", message: null };

  const current = await getCatalogProductById(id);
  if (!current) return { error: "Ese producto ya no está en el catálogo.", message: null };

  const result = await deleteProduct(id, await countOrdersForSku(current.sku));
  if (result.error || !result.deleted) {
    return { error: result.error ?? "No se pudo eliminar el producto.", message: null };
  }

  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/tienda");
  if (result.sku) {
    revalidatePath(`/panel/catalogo/${result.sku}`);
    revalidatePath(`/tienda/producto/${result.sku}`);
  }
  redirect("/panel/catalogo");
}
