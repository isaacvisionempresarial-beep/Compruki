"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { addOrderLine } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function addOrderLineAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""), access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite corregir este pedido.", orderId };
  if (!hasPermission(access, "orders_money")) return { error: "Tu rol no permite agregar productos al pedido.", orderId };
  const line = { sku: String(formData.get("sku") ?? ""), variant: String(formData.get("variant") ?? ""), quantity: Number(formData.get("quantity")) };
  const result = await addOrderLine(orderId, line, access.actorName);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo agregar el producto.", orderId };
  refreshOrderScreens();
  for (const path of ["/panel", "/panel/catalogo", "/panel/rentabilidad", `/tienda/pedido/${orderId}`]) revalidatePath(path);
  return { error: null, orderId };
}
