import { markQueueNotice } from "@/server/dropi-connection-notices-queue";

export async function syncQueueWithOrderIncident(orderId: string, active: boolean) {
  try { return await markQueueNotice(orderId, active); } catch { return { error: "No se pudo registrar el aviso. No se envió a Dropi." }; }
}
