import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { orderRowsForUpsert } from "@/server/pg-persistence-orders-write-rows";
import { pruneRemovedOrders } from "@/server/pg-persistence-orders-write-prune";
import { upsertOrderRows } from "@/server/pg-persistence-orders-write-upsert";

export async function saveOrders(orders: StoreOrder[]): Promise<void> {
  const [tenantId, supabase, now] = [await getPilotTenantId(), createAdminSupabase(), new Date().toISOString()];
  const rows = orderRowsForUpsert(orders, tenantId, now);
  if (rows.length > 0) await upsertOrderRows(supabase, tenantId, rows);
  await pruneRemovedOrders(supabase, tenantId, orders);
}
