import type { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow, RECONCILED_DETAIL } from "@/server/dropi-connection-core";

/** Alinea provider_order_links con el número anotado; true si aún falta escribir el job bloqueado. */
export async function settleNotedLink(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, order: { id: string; number: string }, noted: string, link: LinkRow | undefined, idempotencyKey: string): Promise<boolean> {
  if (link?.external_order_id === noted) {
    await supabase.from("integration_jobs").update({ status: "bloqueado", next_run_at: null, last_detail: RECONCILED_DETAIL }).eq("tenant_id", tenantId).eq("idempotency_key", idempotencyKey).neq("last_detail", RECONCILED_DETAIL);
    return false;
  }
  if (link) { await supabase.from("provider_order_links").update({ external_order_id: noted, sync_status: "bloqueado", order_number: order.number }).eq("id", link.id); return true; }
  const inserted = await supabase.from("provider_order_links").insert({ tenant_id: tenantId, order_id: order.id, order_number: order.number, provider: "dropi", external_order_id: noted, idempotency_key: idempotencyKey, sync_status: "bloqueado" });
  return !inserted.error || inserted.error.code === "23505";
}
