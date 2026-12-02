"use server";

import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { deactivateProduct } from "@/server/catalog-store";
import type { ProductLifecycleState } from "@/server/catalog-actions-types";
import { finishDeactivation } from "@/server/catalog-actions-lifecycle-deactivate-done";

export async function deactivateProductAction(_state: ProductLifecycleState, formData: FormData): Promise<ProductLifecycleState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite cambiar el catálogo.", message: null };
  if (!hasPermission(access, "catalog_manage")) return { error: "Tu rol no permite desactivar productos.", message: null };
  const id = String(formData.get("id") ?? "").trim(); if (!id) return { error: "No encontré ese producto.", message: null };
  const result = await deactivateProduct(id, access.actorName);
  if (result.error || !result.product) return { error: result.error ?? "No se pudo marcar como no disponible.", message: null };
  return finishDeactivation(result.product);
}
