import type { CatalogProduct } from "@/lib/catalog";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { refuseForeignIds } from "@/server/pg-persistence-guard";

export async function saveProducts(products: CatalogProduct[]): Promise<void> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();

  const rows = products.map((product) => ({
    id: product.id,
    tenant_id: tenantId,
    sku: product.sku,
    published: product.published,
    available: product.available,
    updated_at: product.updatedAt,
    document: product,
  }));

  if (rows.length > 0) {
    await refuseForeignIds(supabase, "products", tenantId, rows.map((row) => row.id));
    const { error: upsertError } = await supabase.from("products").upsert(rows, { onConflict: "id" });
    if (upsertError) {
      throw new Error(`No se pudo guardar el catálogo: ${upsertError.message}`);
    }
  }

  const keepIds = new Set(products.map((product) => product.id));
  const { data: existing, error: listError } = await supabase.from("products").select("id").eq("tenant_id", tenantId);
  if (listError) {
    throw new Error(`No se pudo sincronizar el catálogo: ${listError.message}`);
  }

  const removeIds = (existing ?? []).map((row) => row.id as string).filter((id) => !keepIds.has(id));
  if (removeIds.length > 0) {
    const { error: deleteError } = await supabase.from("products").delete().in("id", removeIds).eq("tenant_id", tenantId);
    if (deleteError) {
      throw new Error(`No se pudieron quitar productos: ${deleteError.message}`);
    }
  }
}
