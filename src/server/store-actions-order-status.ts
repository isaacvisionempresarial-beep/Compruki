"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { ownerOnlyOrderIntent, type OrderAction } from "@/lib/store-order";
import { syncQueueWithOrderIncident } from "@/server/dropi-connection";
import { updateOrder } from "@/server/order-store";
import { ORDER_ACTIONS, refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function updateOrderAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite cambiar este pedido.", orderId };
    }

  const intent = String(formData.get("intent") ?? "");
  if (!ORDER_ACTIONS.includes(intent as OrderAction)) {
    return { error: "Esa acción no existe.", orderId };
  }
  if (ownerOnlyOrderIntent(intent) && !hasPermission(access, "orders_money")) {
    return { error: "Tu rol no permite marcar o quitar el cobro.", orderId };
  }

  const result = await updateOrder(orderId, intent as OrderAction, access.actorName, String(formData.get("customerReason") ?? ""));
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo actualizar el pedido.", orderId };
  }
  if (intent === "incidencia" || intent === "resolver") {
    await syncQueueWithOrderIncident(orderId, intent === "incidencia");
  }

  refreshOrderScreens();
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${result.order.id}`);
  return { error: null, orderId };
}