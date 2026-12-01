import type { CatalogProduct } from "@/lib/catalog";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { refuseForeignIds } from "@/server/pg-persistence-guard";
import { pruneRemovedProducts } from "@/server/pg-persistence-catalog-prune";

export async function saveProducts(products: CatalogProduct[]): Promise<void> {
  const tenantId = await getPilotTenantId(), supabase = createAdminSupabase();
  const rows = products.map((product) => ({
    id: product.id, tenant_id: tenantId, sku: product.sku, published: product.published, available: product.available,
    updated_at: product.updatedAt, document: product,
  }));
  if (rows.length > 0) {
    await refuseForeignIds(supabase, "products", tenantId, rows.map((row) => row.id));
    const { error: upsertError } = await supabase.from("products").upsert(rows, { onConflict: "id" });
    if (upsertError) throw new Error(`No se pudo guardar el catálogo: ${upsertError.message}`);
  }
  await pruneRemovedProducts(supabase, tenantId, new Set(products.map((product) => product.id)));
}
