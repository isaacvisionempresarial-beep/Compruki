import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/dropi-connection-core";

type Supabase = ReturnType<typeof createAdminSupabase>;

export { insertBlockedDropiJob, noteQueuedDropiHistory } from "@/server/dropi-connection-enqueue-insert-job";

export async function insertBlockedDropiLink(supabase: Supabase, tenantId: string, order: { id: string; number: string }, idempotencyKey: string): Promise<{ error: DropiEnqueueState | null; alreadyQueued: boolean }> {
  const { error } = await supabase.from("provider_order_links").insert({
    tenant_id: tenantId, order_id: order.id, order_number: order.number, provider: "dropi",
    external_order_id: null, idempotency_key: idempotencyKey, sync_status: "bloqueado",
  });
  if (!error) return { error: null, alreadyQueued: false };
  if (error.code === "23505") return { error: null, alreadyQueued: true };
  const reason = missingTable(error.message)
    ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
    : "No se pudo dejar el pedido en la cola. No se envió a Dropi.";
  return { error: { error: reason, message: null }, alreadyQueued: false };
}
