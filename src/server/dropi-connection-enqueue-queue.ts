import type { DropiEnqueueState } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingTable } from "@/server/dropi-connection-core";
import {
  insertBlockedDropiJob,
  insertBlockedDropiLink,
  noteQueuedDropiHistory,
} from "@/server/dropi-connection-enqueue-insert";
import { getPilotTenantId } from "@/server/tenant";

type QueueOrder = {
  id: string;
  number: string;
  idempotencyKey: string;
};

export async function placeBlockedDropiQueue(
  order: QueueOrder,
  actorName: string,
  deniedDetail: string,
): Promise<DropiEnqueueState> {
  const idempotencyKey = `dropi:${order.idempotencyKey}`;
  let alreadyQueued = false;
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const existing = await supabase
      .from("provider_order_links")
      .select("id, external_order_id")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .eq("order_id", order.id)
      .maybeSingle();
    if (existing.error) {
      return {
        error: missingTable(existing.error.message)
          ? "Falta la tabla de la cola. Corre 011_dropi_connection.sql en Supabase. El pedido no cambió."
          : "No se pudo leer la cola. El pedido no cambió.",
        message: null,
      };
    }

    if (existing.data?.external_order_id) {
      return {
        error: null,
        message: "Ya está conciliado a mano. No se crea otro envío. El total guardado no cambió.",
      };
    }

    alreadyQueued = Boolean(existing.data);
    if (!alreadyQueued) {
      const linked = await insertBlockedDropiLink(supabase, tenantId, order, idempotencyKey);
      if (linked.error) return linked.error;
      alreadyQueued = linked.alreadyQueued;
    }

    const jobError = await insertBlockedDropiJob(supabase, tenantId, order, idempotencyKey, deniedDetail);
    if (jobError) return jobError;

    const historyError = await noteQueuedDropiHistory(order.id, actorName, alreadyQueued);
    if (historyError) return historyError;
  } catch {
    return { error: "No se pudo dejar el pedido en la cola. No se envió a Dropi.", message: null };
  }

  return {
    error: null,
    message: alreadyQueued
      ? "Ya estaba en la cola. No se creó otra. No se envió a Dropi y el total guardado no cambió."
      : "Quedó en la cola, bloqueado. Dropi no está conectado: no se creó una orden allá y el total guardado no cambió.",
  };
}
