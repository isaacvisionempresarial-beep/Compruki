import { dropiAdapter } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow, RECONCILED_DETAIL } from "@/server/dropi-connection-core";
import { writeBlockedJob } from "@/server/dropi-connection-reconcile-job";

type Supabase = ReturnType<typeof createAdminSupabase>;

export async function applyNotedDropiNumber(
  supabase: Supabase,
  tenantId: string,
  order: { id: string; number: string },
  noted: string,
  link: LinkRow | undefined,
  idempotencyKey: string,
) {
  if (link?.external_order_id === noted) {
    await supabase
      .from("integration_jobs")
      .update({ status: "bloqueado", next_run_at: null, last_detail: RECONCILED_DETAIL })
      .eq("tenant_id", tenantId)
      .eq("idempotency_key", idempotencyKey)
      .neq("last_detail", RECONCILED_DETAIL);
    return;
  }
  if (!link) {
    const inserted = await supabase.from("provider_order_links").insert({
      tenant_id: tenantId,
      order_id: order.id,
      order_number: order.number,
      provider: "dropi",
      external_order_id: noted,
      idempotency_key: idempotencyKey,
      sync_status: "bloqueado",
    });
    if (inserted.error && inserted.error.code !== "23505") return;
  } else {
    await supabase
      .from("provider_order_links")
      .update({ external_order_id: noted, sync_status: "bloqueado", order_number: order.number })
      .eq("id", link.id);
  }
  await writeBlockedJob(supabase, tenantId, order.id, order.number, idempotencyKey, RECONCILED_DETAIL);
}

export async function clearNotedDropiNumber(
  supabase: Supabase,
  tenantId: string,
  order: { id: string; number: string },
  link: LinkRow,
  idempotencyKey: string,
) {
  await supabase
    .from("provider_order_links")
    .update({ external_order_id: null, sync_status: "bloqueado" })
    .eq("id", link.id);
  await writeBlockedJob(supabase, tenantId, order.id, order.number, idempotencyKey, dropiAdapter.createOrder().detail);
}
