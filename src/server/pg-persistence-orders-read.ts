import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { allowLocalJsonBootstrap, loadLocalOrders } from "@/server/pg-persistence-local";
import { saveOrders } from "@/server/pg-persistence-orders-write";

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

export type OrderStatusCount = { status: string; count: number };

/** Conteos por status usando columnas indexables (028). Fallback a document si falta la migración. */
export async function countOrdersByStatusColumn(): Promise<OrderStatusCount[] | null> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("orders")
      .select("status")
      .eq("tenant_id", tenantId);
    if (error) {
      if (/status|schema cache|does not exist/i.test(error.message)) return null;
      return null;
    }
    const map = new Map<string, number>();
    for (const row of data ?? []) {
      const status = String(row.status || "pendiente_confirmacion");
      map.set(status, (map.get(status) ?? 0) + 1);
    }
    return [...map.entries()]
      .map(([status, count]) => ({ status, count }))
      .sort((a, b) => a.status.localeCompare(b.status, "es"));
  } catch {
    return null;
  }
}

export async function probeOrdersIndexedColumns(): Promise<boolean> {
  try {
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("orders").select("id, status, customer_name, total, collected").limit(1);
    if (!error) return true;
    return !/status|customer_name|schema cache|does not exist/i.test(error.message);
  } catch {
    return false;
  }
}