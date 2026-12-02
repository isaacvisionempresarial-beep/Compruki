import { dropiAdapter } from "@/lib/dropi-provider";
import type { createAdminSupabase } from "@/lib/supabase/admin";
import { NOTICE_DETAIL } from "@/server/dropi-connection-core";

export async function setQueueNoticeStatus(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, link: { id: string; idempotency_key: string }, active: boolean) {
  const nextStatus = active ? "incidencia" : "bloqueado", detail = active ? NOTICE_DETAIL : dropiAdapter.createOrder().detail;
  if ((await supabase.from("provider_order_links").update({ sync_status: nextStatus }).eq("id", link.id)).error) return { error: "No se pudo registrar el aviso. No se envió a Dropi." };
  await supabase.from("integration_jobs").update({ status: nextStatus, next_run_at: null, last_detail: detail })
    .eq("tenant_id", tenantId).eq("idempotency_key", link.idempotency_key);
  return { error: null };
}
