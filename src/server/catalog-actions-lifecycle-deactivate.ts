"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { deactivateProduct } from "@/server/catalog-store";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";

export async function deactivateProductAction(
  _state: ProductLifecycleState,
  formData: FormData,
): Promise<ProductLifecycleState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite cambiar el catálogo.", message: null };
  if (!hasPermission(access, "catalog_manage")) return { error: "Tu rol no permite desactivar productos.", message: null };

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "No encontré ese producto.", message: null };

  const result = await deactivateProduct(id, access.actorName);
  if (result.error || !result.product) return { error: result.error ?? "No se pudo marcar como no disponible.", message: null };

  const { sku, published } = result.product;
  for (const path of ["/panel/catalogo", `/panel/catalogo/${sku}`, "/panel/rentabilidad", "/tienda", `/tienda/producto/${sku}`]) {
    revalidatePath(path);
  }
  return {
    error: null,
    message: published
      ? "Marcado como no disponible. No se puede pedir. Sigue publicado. El precio no cambió."
      : "Marcado como no disponible. No se puede pedir. Sigue sin publicar. El precio no cambió.",
  };
}
