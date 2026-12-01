"use server";

import { revalidatePath } from "next/cache";
import { dropiAdapter, type DropiEnqueueState } from "@/lib/dropi-provider";
import { awaitsDropiNumber, isStoreOrderId } from "@/lib/store-order";
import { getOrder } from "@/server/order-store";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { placeBlockedDropiQueue } from "@/server/dropi-connection-enqueue-queue";

export async function enqueueDropiSend(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const denied = dropiAdapter.createOrder();
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar un pedido en la cola.", message: null };
  if (!hasPermission(access, "store_settings")) {
    return { error: "Tu rol no permite dejar pedidos en la cola. No se envió ni se cobró.", message: null };
  }
  const notFound: DropiEnqueueState = { error: "No encontré ese pedido. El total guardado no cambió.", message: null };
  const orderId = String(formData.get("orderId") ?? "").trim();
  if (!isStoreOrderId(orderId)) return notFound;
  const order = await getOrder(orderId);
  if (!order) return notFound;
  if (!awaitsDropiNumber(order)) {
    return {
      error: "Este pedido no se encola. Hace falta confirmarlo y que todavía no tenga número de Dropi. El total guardado no cambió.",
      message: null,
    };
  }
  if (!/^[0-9a-f-]{36}$/i.test(order.idempotencyKey)) {
    return { error: "Este pedido no tiene una clave estable. No se encoló.", message: null };
  }
  const result = await placeBlockedDropiQueue(order, access.actorName, denied.detail);
  if (result.error) return result;
  for (const path of ["/panel/sincronizacion", "/panel/conexiones"]) revalidatePath(path);
  revalidatePath("/panel/pedidos", "layout");
  return result;
}
