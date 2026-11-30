import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { seedCatalog, type CatalogProduct } from "@/lib/catalog";
import type { StoreOrder } from "@/lib/store-order";
import { foreignIds } from "@/lib/tenant-scope";
import { getPilotTenantId } from "@/server/tenant";

const catalogFile = path.join(process.cwd(), "data", "catalog.json");
const ordersFile = path.join(process.cwd(), "data", "orders.json");

/** En producción no se rehidrata desde data/*.json (evita split-brain). */
function allowLocalJsonBootstrap() {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
  return !/compruki\.com/i.test(site);
}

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

async function refuseForeignIds(
  supabase: ReturnType<typeof createAdminSupabase>,
  table: "products" | "orders",
  tenantId: string,
  ids: string[],
) {
  if (ids.length === 0) return;
  const { data, error } = await supabase.from(table).select("id, tenant_id").in("id", ids);
  if (error) {
    throw new Error(`No se pudo comprobar la tienda de ${table}: ${error.message}`);
  }
  const foreign = foreignIds(
    (data ?? []).map((row) => ({
      id: String(row.id),
      tenant_id: row.tenant_id == null ? null : String(row.tenant_id),
    })),
    tenantId,
  );
  if (foreign.length > 0) {
    throw new Error("Hay un identificador de otra tienda. No se escribió nada.");
  }
}

function loadLocalCatalogOrSeed(): CatalogProduct[] {
  try {
    if (existsSync(catalogFile)) {
      const parsed = JSON.parse(readFileSync(catalogFile, "utf8")) as CatalogProduct[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // cae al seed
  }
  return seedCatalog();
}

function loadLocalOrders(): StoreOrder[] {
  try {
    if (!existsSync(ordersFile)) return [];
    const parsed = JSON.parse(readFileSync(ordersFile, "utf8")) as StoreOrder[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
