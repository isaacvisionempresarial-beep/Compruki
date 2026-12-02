"use server";

import { type LinkRow } from "@/server/dropi-connection-core";
import { reconcileNotedOrder } from "@/server/dropi-connection-reconcile-order";
import { loadReconcileData } from "@/server/dropi-connection-reconcile-load";
import { assertPanelAccess } from "@/server/panel-auth";

export { writeBlockedJob } from "@/server/dropi-connection-reconcile-job";

export async function reconcileNotedDropiNumbers() {
  if (!(await assertPanelAccess())) return;
  const { tenantId, supabase, orders, links } = await loadReconcileData();
  if (links.error) return;

  const linkByOrder = new Map((links.data as LinkRow[]).map((row) => [row.order_id, row]));
  for (const order of orders) await reconcileNotedOrder(supabase, tenantId, order, linkByOrder.get(order.id));
}
