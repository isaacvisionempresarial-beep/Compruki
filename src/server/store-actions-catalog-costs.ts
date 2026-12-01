"use server";

import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { applyCatalogCosts, applySkuCatalogCosts } from "@/server/order-store";
import { revalidateCatalogCostPaths } from "@/server/store-actions-catalog-costs-paths";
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
  const sku = String(formData.get("sku") ?? ""), access = await assertPanelAccess(), scope = formData.get("scope") === "fuera" ? "fuera" : formData.get("scope") === "cuentan" ? "cuentan" : null;
  if (!access) return { error: "Tu sesión no permite copiar el costo.", saved: 0, scope };
  if (!hasPermission(access, "orders_money")) return { error: "Tu rol no permite copiar el costo de la ficha a los pedidos.", saved: 0, scope };
  if (!scope) return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0, scope: null };
  const result = await applySkuCatalogCosts(sku, access.actorName, scope);
  if (result.error) return { error: result.error, saved: 0, scope };
  if (result.saved !== 0) revalidateCatalogCostPaths(sku);
  return { error: null, saved: result.saved, scope };
}
