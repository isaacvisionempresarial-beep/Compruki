import { dropiAdapter } from "@/lib/dropi-provider";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow } from "@/server/dropi-connection-core";
import { writeBlockedJob } from "@/server/dropi-connection-reconcile-job";

type Supabase = ReturnType<typeof createAdminSupabase>;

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
