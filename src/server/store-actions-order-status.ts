"use server";
import { assertPanelAccess } from "@/server/panel-auth";
import type { OrderAction } from "@/lib/store-order";
import { updateOrder } from "@/server/order-store";
import { orderIntentError, refreshAfterOrderStatus } from "@/server/store-actions-order-status-check";
import type { UpdateOrderState } from "@/server/store-actions-types";
export async function updateOrderAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""), access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite cambiar este pedido.", orderId };
  const intent = String(formData.get("intent") ?? ""), intentError = orderIntentError(intent, access);
  if (intentError) return { error: intentError, orderId };
  const result = await updateOrder(orderId, intent as OrderAction, access.actorName, String(formData.get("customerReason") ?? "")); if (result.error || !result.order) return { error: result.error ?? "No se pudo actualizar el pedido.", orderId };
  await refreshAfterOrderStatus(result.order.id, intent); return { error: null, orderId };
}
