import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { refuseForeignIds } from "@/server/pg-persistence-guard";
import { legacyOrderRows, orderRowsForUpsert } from "@/server/pg-persistence-orders-write-rows";
import { pruneRemovedOrders } from "@/server/pg-persistence-orders-write-prune";

export async function saveOrders(orders: StoreOrder[]): Promise<void> {
  const [tenantId, supabase, now] = [await getPilotTenantId(), createAdminSupabase(), new Date().toISOString()];
  const rows = orderRowsForUpsert(orders, tenantId, now);
  if (rows.length > 0) {
    await refuseForeignIds(supabase, "orders", tenantId, rows.map((row) => row.id));
    let { error: upsertError } = await supabase.from("orders").upsert(rows, { onConflict: "id" });
    if (upsertError && /customer_user_id|status|customer_name|collected|updated_at/i.test(upsertError.message)) ({ error: upsertError } = await supabase.from("orders").upsert(legacyOrderRows(rows), { onConflict: "id" }));
    if (upsertError) throw new Error(`No se pudieron guardar los pedidos: ${upsertError.message}`);
  }
  await pruneRemovedOrders(supabase, tenantId, orders);
}
