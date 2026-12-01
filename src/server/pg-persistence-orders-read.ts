import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { allowLocalJsonBootstrap, loadLocalOrders } from "@/server/pg-persistence-local";
import { saveOrders } from "@/server/pg-persistence-orders-write";

export type { OrderStatusCount } from "@/server/pg-persistence-orders-read-counts";
export {
  countOrdersByStatusColumn,
  probeOrdersIndexedColumns,
} from "@/server/pg-persistence-orders-read-counts";

export async function loadOrders(): Promise<StoreOrder[]> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { data, error } = await supabase.from("orders").select("document").eq("tenant_id", tenantId);

  if (error) {
    throw new Error(
      `No se pudieron leer los pedidos: ${error.message}. ¿Ejecutaste supabase/migrations/002_catalog_orders.sql?`,
    );
  }

  const docs = (data ?? []).map((row) => row.document as StoreOrder).filter(Boolean);
  if (docs.length === 0 && allowLocalJsonBootstrap()) {
    const local = loadLocalOrders();
    if (local.length > 0) {
      await saveOrders(local);
      return local;
    }
    return [];
  }

  return docs;
}
