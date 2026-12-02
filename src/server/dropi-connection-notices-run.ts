import { revalidatePath } from "next/cache";
import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { appendOrderHistory } from "@/server/order-store";
import { guardOperationalNotice } from "@/server/dropi-connection-notices-guard";
import { NOTICE_HISTORY, NOTICE_MESSAGE } from "@/server/dropi-connection-notices-text";
import { lookupNoticeOrder } from "@/server/dropi-connection-notices-lookup";
import { syncQueueWithOrderIncident } from "@/server/dropi-connection-notices-mark";
export async function runOperationalNotice(rawOrderId: string, actorName: string): Promise<DropiEnqueueState> {
  const found = await lookupNoticeOrder(rawOrderId); if (found.early) return found.early;
  const orderId = found.order.id, blocked = await guardOperationalNotice(orderId); if (blocked) return blocked;
  const marked = await syncQueueWithOrderIncident(orderId, true); if (marked.error) return { error: marked.error, message: null };
  if ((await appendOrderHistory(orderId, NOTICE_HISTORY, actorName)).error) return { error: "El aviso quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null };
  revalidatePath("/panel/sincronizacion"); revalidatePath("/panel/conexiones"); revalidatePath("/panel/pedidos", "layout"); return { error: null, message: NOTICE_MESSAGE };
}
