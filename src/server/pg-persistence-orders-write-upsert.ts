import type { createAdminSupabase } from "@/lib/supabase/admin";
import { refuseForeignIds } from "@/server/pg-persistence-guard";
import { legacyOrderRows, type orderRowsForUpsert } from "@/server/pg-persistence-orders-write-rows";

export async function upsertOrderRows(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, rows: ReturnType<typeof orderRowsForUpsert>): Promise<void> {
  await refuseForeignIds(supabase, "orders", tenantId, rows.map((row) => row.id));
  let { error: upsertError } = await supabase.from("orders").upsert(rows, { onConflict: "id" });
  if (upsertError && /customer_user_id|status|customer_name|collected|updated_at/i.test(upsertError.message)) ({ error: upsertError } = await supabase.from("orders").upsert(legacyOrderRows(rows), { onConflict: "id" }));
  if (upsertError) throw new Error(`No se pudieron guardar los pedidos: ${upsertError.message}`);
}
