import { validateProviderRef, type StoreOrder } from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow } from "@/server/dropi-connection-core";
import { applyNotedDropiNumber, clearNotedDropiNumber } from "@/server/dropi-connection-reconcile-apply";

export async function reconcileNotedOrder(
  supabase: ReturnType<typeof createAdminSupabase>,
  tenantId: string,
  order: StoreOrder,
  link: LinkRow | undefined,
) {
  const noted = validateProviderRef(order.providerRef ?? "").value;
  const stableKey = /^[0-9a-f-]{36}$/i.test(order.idempotencyKey);
  const idempotencyKey = link?.idempotency_key || (stableKey ? `dropi:${order.idempotencyKey}` : "");
  if (noted) {
    if (idempotencyKey) await applyNotedDropiNumber(supabase, tenantId, order, noted, link, idempotencyKey);
    return;
  }
  if (link?.external_order_id) await clearNotedDropiNumber(supabase, tenantId, order, link, idempotencyKey);
}
