"use server";

import { validateProviderRef } from "@/lib/store-order";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow } from "@/server/dropi-connection-core";
import {
  applyNotedDropiNumber,
  clearNotedDropiNumber,
} from "@/server/dropi-connection-reconcile-apply";
import { listOrders } from "@/server/order-store";
import { assertPanelAccess } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";

export { writeBlockedJob } from "@/server/dropi-connection-reconcile-job";

export async function reconcileNotedDropiNumbers() {
  const access = await assertPanelAccess();
  if (!access) return;
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const [orders, links] = await Promise.all([
    listOrders(),
    supabase
      .from("provider_order_links")
      .select("id, order_id, order_number, sync_status, external_order_id, idempotency_key")
      .eq("tenant_id", tenantId)
      .eq("provider", "dropi")
      .limit(200),
  ]);
  if (links.error) return;

  const linkByOrder = new Map((links.data as LinkRow[]).map((row) => [row.order_id, row]));
  for (const order of orders) {
    const noted = validateProviderRef(order.providerRef ?? "").value;
    const link = linkByOrder.get(order.id);
    const stableKey = /^[0-9a-f-]{36}$/i.test(order.idempotencyKey);
    const idempotencyKey = link?.idempotency_key || (stableKey ? `dropi:${order.idempotencyKey}` : "");
    if (noted) {
      if (!idempotencyKey) continue;
      await applyNotedDropiNumber(supabase, tenantId, order, noted, link, idempotencyKey);
      continue;
    }
    if (link?.external_order_id) {
      await clearNotedDropiNumber(supabase, tenantId, order, link, idempotencyKey);
    }
  }
}
