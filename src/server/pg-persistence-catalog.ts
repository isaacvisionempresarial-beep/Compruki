import type { CatalogProduct } from "@/lib/catalog";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { allowLocalJsonBootstrap, loadLocalCatalogOrSeed } from "@/server/pg-persistence-local";
import { saveProducts } from "@/server/pg-persistence-catalog-save";

export { saveProducts } from "@/server/pg-persistence-catalog-save";

export async function loadProducts(): Promise<CatalogProduct[]> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const { data, error } = await supabase.from("products").select("document").eq("tenant_id", tenantId);

  if (error) {
    throw new Error(
      `No se pudo leer el catálogo: ${error.message}. ¿Ejecutaste supabase/migrations/002_catalog_orders.sql?`,
    );
  }

  const docs = (data ?? []).map((row) => row.document as CatalogProduct).filter(Boolean);
  if (docs.length === 0 && allowLocalJsonBootstrap()) {
    const seeded = loadLocalCatalogOrSeed();
    await saveProducts(seeded);
    return seeded;
  }

  return docs;
}
