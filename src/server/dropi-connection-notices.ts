"use server";

import { revalidatePath } from "next/cache";
import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { appendOrderHistory } from "@/server/order-store";
import { assertPanelAccess } from "@/server/panel-auth";
import { guardOperationalNotice } from "@/server/dropi-connection-notices-guard";
import { NOTICE_HISTORY, NOTICE_MESSAGE } from "@/server/dropi-connection-notices-text";
import { lookupNoticeOrder } from "@/server/dropi-connection-notices-lookup";
import { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";

export { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";

export async function recordOperationalNotice(_state: DropiEnqueueState, formData: FormData): Promise<DropiEnqueueState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Entra al panel para dejar el aviso.", message: null };
  const found = await lookupNoticeOrder(String(formData.get("orderId") ?? "").trim());
  if (found.early) return found.early;
  const orderId = found.order.id;

  const blocked = await guardOperationalNotice(orderId); if (blocked) return blocked;

  const marked = await syncQueueWithOrderIncident(orderId, true); if (marked.error) return { error: marked.error, message: null };
  const noted = await appendOrderHistory(orderId, NOTICE_HISTORY, access.actorName);
  if (noted.error) return { error: "El aviso quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null };

  revalidatePath("/panel/sincronizacion"); revalidatePath("/panel/conexiones");
  revalidatePath("/panel/pedidos", "layout");
  return { error: null, message: NOTICE_MESSAGE };
}
