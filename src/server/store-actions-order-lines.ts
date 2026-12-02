"use server";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveOrderLines } from "@/server/order-store";
import { lineEditsFrom } from "@/server/store-actions-shared";
import { refreshOrderLineScreens } from "@/server/store-actions-order-lines-refresh";
import type { UpdateOrderState } from "@/server/store-actions-types";
export { addOrderLineAction } from "@/server/store-actions-order-lines-add";
export async function saveOrderLinesAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""), access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite corregir este pedido.", orderId };
  const drafts = lineEditsFrom(formData.get("lines")); if (!drafts) return { error: "No se pudieron leer los productos.", orderId };
  const result = await saveOrderLines(orderId, drafts, access.actorName, { restrictMoney: !hasPermission(access, "orders_money") }); if (result.error || !result.order) return { error: result.error ?? "No se pudieron guardar las cantidades.", orderId };
  refreshOrderLineScreens(orderId); return { error: null, orderId };
}
