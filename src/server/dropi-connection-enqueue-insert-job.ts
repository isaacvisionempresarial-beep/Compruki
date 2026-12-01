import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { QUEUE_NOTE, missingTable } from "@/server/dropi-connection-core";
import { appendOrderHistory } from "@/server/order-store";

type Supabase = ReturnType<typeof createAdminSupabase>;

export async function insertBlockedDropiJob(
  supabase: Supabase,
  tenantId: string,
  order: { id: string; number: string },
  idempotencyKey: string,
  deniedDetail: string,
): Promise<DropiEnqueueState | null> {
  const job = await supabase.from("integration_jobs").insert({
    tenant_id: tenantId,
    job_type: "enviar_pedido",
    status: "bloqueado",
    attempts: 0,
    next_run_at: null,
    correlation_id: order.id,
    order_number: order.number,
    idempotency_key: idempotencyKey,
    last_detail: deniedDetail,
  });
  if (job.error && job.error.code !== "23505") {
    return {
      error: missingTable(job.error.message)
        ? "Falta la tabla de trabajos. Corre 011_dropi_connection.sql en Supabase. No se envió a Dropi."
        : "La cola quedó a medias. Recarga Sincronización. No se envió a Dropi.",
      message: null,
    };
  }
  return null;
}

export async function noteQueuedDropiHistory(orderId: string, actorName: string, alreadyQueued: boolean) {
  if (alreadyQueued) return null;
  const noted = await appendOrderHistory(orderId, QUEUE_NOTE, actorName);
  if (noted.error) {
    return { error: "Quedó en la cola, pero el historial no se anotó. No se envió a Dropi.", message: null } as const;
  }
  return null;
}
