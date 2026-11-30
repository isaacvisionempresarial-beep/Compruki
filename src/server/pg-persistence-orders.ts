import { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";
import { getPilotTenantId } from "@/server/tenant";
import { allowLocalJsonBootstrap, loadLocalOrders } from "@/server/pg-persistence-local";
import { refuseForeignIds } from "@/server/pg-persistence-guard";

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

export async function saveOrders(orders: StoreOrder[]): Promise<void> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();

  const rows = orders.map((order) => ({
    id: order.id,
    tenant_id: tenantId,
    number: order.number,
    phone: order.phone,
    idempotency_key: order.idempotencyKey,
    created_at: order.createdAt,
    customer_user_id: order.customerUserId ?? null,
    status: order.status,
    customer_name: order.customerName ?? "",
    total: order.total ?? 0,
    collected: Boolean(order.collected),
    updated_at: now,
    document: order,
  }));

  if (rows.length > 0) {
    await refuseForeignIds(supabase, "orders", tenantId, rows.map((row) => row.id));
    let { error: upsertError } = await supabase.from("orders").upsert(rows, { onConflict: "id" });
    if (upsertError && /customer_user_id|status|customer_name|collected|updated_at/i.test(upsertError.message)) {
      const legacy = rows.map(
        ({
          customer_user_id: _c,
          status: _s,
          customer_name: _n,
          total: _t,
          collected: _col,
          updated_at: _u,
          ...rest
        }) => rest,
      );
      ({ error: upsertError } = await supabase.from("orders").upsert(legacy, { onConflict: "id" }));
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