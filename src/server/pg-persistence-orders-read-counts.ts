import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export type OrderStatusCount = { status: string; count: number };

/** Conteos por status usando columnas indexables (028). Fallback a document si falta la migración. */
export async function countOrdersByStatusColumn(): Promise<OrderStatusCount[] | null> {
  try {
    const { data, error } = await createAdminSupabase().from("orders").select("status").eq("tenant_id", await getPilotTenantId());
    if (error) return null;
    const map = new Map<string, number>();
    for (const row of data ?? []) { const status = String(row.status || "pendiente_confirmacion"); map.set(status, (map.get(status) ?? 0) + 1); }
    return [...map.entries()].map(([status, count]) => ({ status, count })).sort((a, b) => a.status.localeCompare(b.status, "es"));
  } catch { return null; }
}

export async function probeOrdersIndexedColumns(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase().from("orders").select("id, status, customer_name, total, collected").limit(1);
    return !error || !/status|customer_name|schema cache|does not exist/i.test(error.message);
  } catch { return false; }
}
