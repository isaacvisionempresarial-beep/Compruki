import { foreignIds } from "@/lib/tenant-scope";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function refuseForeignIds(supabase: ReturnType<typeof createAdminSupabase>, table: "products" | "orders", tenantId: string, ids: string[]) {
  if (ids.length === 0) return;
  const { data, error } = await supabase.from(table).select("id, tenant_id").in("id", ids);
  if (error) throw new Error(`No se pudo comprobar la tienda de ${table}: ${error.message}`);
  const rows = (data ?? []).map((row) => ({ id: String(row.id), tenant_id: row.tenant_id == null ? null : String(row.tenant_id) }));
  if (foreignIds(rows, tenantId).length > 0) throw new Error("Hay un identificador de otra tienda. No se escribió nada.");
}
