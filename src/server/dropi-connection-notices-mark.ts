import { dropiAdapter } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { NOTICE_DETAIL, missingTable } from "@/server/dropi-connection-core";

async function markQueueNotice(orderId: string, active: boolean) {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const link = await supabase
    .from("provider_order_links")
    .select("id, order_number, external_order_id, idempotency_key, sync_status")
    .eq("tenant_id", tenantId)
    .eq("provider", "dropi")
    .eq("order_id", orderId)
    .maybeSingle();
  if (link.error) {
    return {
      error: missingTable(link.error.message)
        ? "Falta la tabla de la cola. El pedido no se envió."
        : "No se pudo leer la cola. El pedido no se envió.",
    };
  }
  if (!link.data || link.data.external_order_id) return { error: null };
  const nextStatus = active ? "incidencia" : "bloqueado";
  if (!active && link.data.sync_status !== "incidencia") return { error: null };
  if (active && link.data.sync_status === "incidencia") return { error: null };
  const detail = active ? NOTICE_DETAIL : dropiAdapter.createOrder().detail;
  const updated = await supabase.from("provider_order_links").update({ sync_status: nextStatus }).eq("id", link.data.id);
  if (updated.error) return { error: "No se pudo registrar el aviso. No se envió a Dropi." };
  await supabase
    .from("integration_jobs")
    .update({ status: nextStatus, next_run_at: null, last_detail: detail })
    .eq("tenant_id", tenantId)
    .eq("idempotency_key", link.data.idempotency_key);
  return { error: null };
}

export async function syncQueueWithOrderIncident(orderId: string, active: boolean) {
  try {
    return await markQueueNotice(orderId, active);
  } catch {
    return { error: "No se pudo registrar el aviso. No se envió a Dropi." };
  }
}
