import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { QUEUE_NOTE, missingTable } from "@/server/dropi-connection-core";
import { appendOrderHistory } from "@/server/order-store";

type Supabase = ReturnType<typeof createAdminSupabase>;

export async function insertBlockedDropiLink(
  supabase: Supabase,
  tenantId: string,
  order: { id: string; number: string },
  idempotencyKey: string,
): Promise<{ error: DropiEnqueueState | null; alreadyQueued: boolean }> {
  const inserted = await supabase.from("provider_order_links").insert({
    tenant_id: tenantId,
    order_id: order.id,
    order_number: order.number,
    provider: "dropi",
    external_order_id: null,
    idempotency_key: idempotencyKey,
    sync_status: "bloqueado",
  });
  if (inserted.error) {
    if (inserted.error.code === "23505") {
      return { error: null, alreadyQueued: true };
    }
    return {
      error: {
        error: missingTable(inserted.error.message)
          ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
          : "No se pudo dejar el pedido en la cola. No se envió a Dropi.",
        message: null,
      },
      alreadyQueued: false,
    };
  }
  return { error: null, alreadyQueued: false };
}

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
