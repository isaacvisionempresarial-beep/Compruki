import type { CatalogProduct } from "@/lib/catalog";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export async function readCatalogDocuments(): Promise<CatalogProduct[]> {
  const tenantId = await getPilotTenantId();
  const { data, error } = await createAdminSupabase().from("products").select("document").eq("tenant_id", tenantId);
  if (error) throw new Error(`No se pudo leer el catálogo: ${error.message}. ¿Ejecutaste supabase/migrations/002_catalog_orders.sql?`);
  return (data ?? []).map((row) => row.document as CatalogProduct).filter(Boolean);
}
