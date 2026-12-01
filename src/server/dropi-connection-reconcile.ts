"use server";

import { createAdminSupabase } from "@/lib/supabase/admin";
import { type LinkRow } from "@/server/dropi-connection-core";
import { reconcileNotedOrder } from "@/server/dropi-connection-reconcile-order";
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
    supabase.from("provider_order_links")
      .select("id, order_id, order_number, sync_status, external_order_id, idempotency_key")
      .eq("tenant_id", tenantId).eq("provider", "dropi").limit(200),
  ]);
  if (links.error) return;

  const linkByOrder = new Map((links.data as LinkRow[]).map((row) => [row.order_id, row]));
  for (const order of orders) await reconcileNotedOrder(supabase, tenantId, order, linkByOrder.get(order.id));
}
