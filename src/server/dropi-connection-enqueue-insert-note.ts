import { QUEUE_NOTE } from "@/server/dropi-connection-core";
import { appendOrderHistory } from "@/server/order-store";
export async function noteQueuedDropiHistory(orderId: string, actorName: string, alreadyQueued: boolean) {
  if (alreadyQueued) return null;
  const noted = await appendOrderHistory(orderId, QUEUE_NOTE, actorName); return noted.error ? ({ error: "Quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null } as const) : null;
}
