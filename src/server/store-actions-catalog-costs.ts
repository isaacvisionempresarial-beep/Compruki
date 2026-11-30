"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { applyCatalogCosts, applySkuCatalogCosts } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { SkuCostState, UpdateOrderState } from "@/server/store-actions-types";

export async function applyCatalogCostAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite anotar el costo.", orderId };
  }
  if (!hasPermission(access, "orders_money")) {
    return { error: "Tu rol no permite copiar el costo de la ficha a este pedido.", orderId };
  }

  const result = await applyCatalogCosts(orderId, access.actorName);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo anotar el costo de la ficha.", orderId };
  if (!result.saved) return { error: null, orderId };

  refreshOrderScreens();
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/panel");
  return { error: null, orderId };
}

export async function applySkuCatalogCostAction(_state: SkuCostState, formData: FormData): Promise<SkuCostState> {
  const sku = String(formData.get("sku") ?? "");
  const scope = formData.get("scope") === "fuera" ? "fuera" : formData.get("scope") === "cuentan" ? "cuentan" : null;
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite copiar el costo.", saved: 0, scope };
  if (!hasPermission(access, "orders_money")) {
    return { error: "Tu rol no permite copiar el costo de la ficha a los pedidos.", saved: 0, scope };
  }
  if (!scope) return { error: "Elige si copias los que ya cuentan o los que siguen fuera.", saved: 0, scope: null };
  const result = await applySkuCatalogCosts(sku, access.actorName, scope);
  if (result.error) return { error: result.error, saved: 0, scope };
  if (result.saved === 0) return { error: null, saved: 0, scope };
  refreshOrderScreens();
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${encodeURIComponent(sku.trim().toUpperCase())}`);
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/panel");
  return { error: null, saved: result.saved, scope };
}