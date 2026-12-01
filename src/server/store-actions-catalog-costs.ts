"use server";

import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { applyCatalogCosts } from "@/server/order-store";
import { revalidateCatalogCostPaths } from "@/server/store-actions-catalog-costs-paths";
import { runApplySkuCatalogCost } from "@/server/store-actions-catalog-costs-sku-run";
import type { SkuCostState, UpdateOrderState } from "@/server/store-actions-types";

export async function applyCatalogCostAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""), access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite anotar el costo.", orderId };
  if (!hasPermission(access, "orders_money")) return { error: "Tu rol no permite copiar el costo de la ficha a este pedido.", orderId };

  const result = await applyCatalogCosts(orderId, access.actorName);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo anotar el costo de la ficha.", orderId };
  if (result.saved) revalidateCatalogCostPaths();
  return { error: null, orderId };
}

export async function applySkuCatalogCostAction(_state: SkuCostState, formData: FormData): Promise<SkuCostState> {
  return runApplySkuCatalogCost(formData);
}
