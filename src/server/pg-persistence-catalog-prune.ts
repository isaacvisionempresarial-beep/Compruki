import type { createAdminSupabase } from "@/lib/supabase/admin";

/** Quita del tenant los productos que ya no están en el catálogo guardado. */
export async function pruneRemovedProducts(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string, keepIds: Set<string>): Promise<void> {
  const { data: existing, error: listError } = await supabase.from("products").select("id").eq("tenant_id", tenantId);
  if (listError) throw new Error(`No se pudo sincronizar el catálogo: ${listError.message}`);
  const removeIds = (existing ?? []).map((row) => row.id as string).filter((id) => !keepIds.has(id));
  if (removeIds.length > 0) {
    const { error: deleteError } = await supabase.from("products").delete().in("id", removeIds).eq("tenant_id", tenantId);
    if (deleteError) throw new Error(`No se pudieron quitar productos: ${deleteError.message}`);
  }
}
