import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { refuseForeignIds } from "@/server/pg-persistence-guard";
import {
  legacyOrderRows,
  orderRowsForUpsert,
} from "@/server/pg-persistence-orders-write-rows";

export async function saveOrders(orders: StoreOrder[]): Promise<void> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  const rows = orderRowsForUpsert(orders, tenantId, now);

  if (rows.length > 0) {
    await refuseForeignIds(supabase, "orders", tenantId, rows.map((row) => row.id));
    let { error: upsertError } = await supabase.from("orders").upsert(rows, { onConflict: "id" });
    if (upsertError && /customer_user_id|status|customer_name|collected|updated_at/i.test(upsertError.message)) {
      ({ error: upsertError } = await supabase
        .from("orders")
        .upsert(legacyOrderRows(rows), { onConflict: "id" }));
    }
    if (upsertError) {
      throw new Error(`No se pudieron guardar los pedidos: ${upsertError.message}`);
    }
  }

  const keepIds = new Set(orders.map((order) => order.id));
  const { data: existing, error: listError } = await supabase.from("orders").select("id").eq("tenant_id", tenantId);
  if (listError) {
    throw new Error(`No se pudo sincronizar pedidos: ${listError.message}`);
  }

  const removeIds = (existing ?? []).map((row) => row.id as string).filter((id) => !keepIds.has(id));
  if (removeIds.length > 0) {
    const { error: deleteError } = await supabase.from("orders").delete().in("id", removeIds).eq("tenant_id", tenantId);
    if (deleteError) {
      throw new Error(`No se pudieron quitar pedidos: ${deleteError.message}`);
    }
  }
}
