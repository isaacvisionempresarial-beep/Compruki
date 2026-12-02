"use server";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";
import { runDeleteProduct } from "@/server/catalog-actions-lifecycle-delete";
export { deactivateProductAction } from "@/server/catalog-actions-lifecycle-deactivate";
export async function deleteProductAction(_state: ProductLifecycleState, formData: FormData): Promise<ProductLifecycleState> {
  const access = await assertPanelAccess();
  if (!access || !hasPermission(access, "catalog_manage")) return { error: access ? "Tu rol no permite eliminar productos." : "Tu sesión no permite cambiar el catálogo.", message: null };
  return runDeleteProduct(String(formData.get("id") ?? "").trim());
}
