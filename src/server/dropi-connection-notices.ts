"use server";

import { revalidatePath } from "next/cache";
import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { isStoreOrderId, validateProviderRef } from "@/lib/store-order";
import { appendOrderHistory, getOrder } from "@/server/order-store";
import { assertPanelAccess } from "@/server/panel-auth";
import { guardOperationalNotice } from "@/server/dropi-connection-notices-guard";
import { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";

export { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";

export async function recordOperationalNotice(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar el aviso.", message: null };
  const orderId = String(formData.get("orderId") ?? "").trim();
  if (!isStoreOrderId(orderId)) {
    return { error: "No encontré ese pedido. El total guardado no cambió.", message: null };
  }
  const order = await getOrder(orderId);
  if (!order) return { error: "No encontré ese pedido. El total guardado no cambió.", message: null };
  if (validateProviderRef(order.providerRef ?? "").value) {
    return { error: null, message: "Ya tiene número anotado. No hace falta un aviso de envío. El total guardado no cambió." };
  }

  const blocked = await guardOperationalNotice(order.id);
  if (blocked) return blocked;

  const marked = await syncQueueWithOrderIncident(order.id, true);
  if (marked.error) return { error: marked.error, message: null };
  const noted = await appendOrderHistory(
    order.id,
    "Dejó un aviso operativo en la cola de Dropi. No se envió, no se reintenta y el cliente no recibe este aviso. El total guardado no cambió. Nadie cobra en el sitio.",
    access.actorName,
  );
  if (noted.error) return { error: "El aviso quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null };

  revalidatePath("/panel/sincronizacion");
  revalidatePath("/panel/conexiones");
  revalidatePath("/panel/pedidos", "layout");
  return {
    error: null,
    message: "Quedó el aviso operativo. No se envió a Dropi, no se reintenta y el cliente no lo recibe. El total guardado no cambió.",
  };
}
