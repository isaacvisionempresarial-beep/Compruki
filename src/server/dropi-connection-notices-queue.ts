import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingTable } from "@/server/dropi-connection-core";
import { setQueueNoticeStatus } from "@/server/dropi-connection-notices-status";

export async function markQueueNotice(orderId: string, active: boolean) {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
  const link = await supabase.from("provider_order_links").select("id, order_number, external_order_id, idempotency_key, sync_status")
    .eq("tenant_id", tenantId).eq("provider", "dropi").eq("order_id", orderId).maybeSingle();
  if (link.error) return { error: `${missingTable(link.error.message) ? "Falta la tabla de la cola." : "No se pudo leer la cola."} El pedido no se envió.` };
  if (!link.data || link.data.external_order_id || active === (link.data.sync_status === "incidencia")) return { error: null };
  return setQueueNoticeStatus(supabase, tenantId, link.data, active);
}
