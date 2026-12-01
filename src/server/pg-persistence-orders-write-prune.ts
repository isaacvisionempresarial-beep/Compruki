import type { createAdminSupabase } from "@/lib/supabase/admin";
import type { StoreOrder } from "@/lib/store-order";

export async function pruneRemovedOrders(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, orders: StoreOrder[]): Promise<void> {
  const keepIds = new Set(orders.map((order) => order.id));
  const { data: existing, error: listError } = await supabase.from("orders").select("id").eq("tenant_id", tenantId);
  if (listError) throw new Error(`No se pudo sincronizar pedidos: ${listError.message}`);
  const removeIds = (existing ?? []).map((row) => row.id as string).filter((id) => !keepIds.has(id));
  if (removeIds.length === 0) return;
  const { error: deleteError } = await supabase.from("orders").delete().in("id", removeIds).eq("tenant_id", tenantId);
  if (deleteError) throw new Error(`No se pudieron quitar pedidos: ${deleteError.message}`);
}
