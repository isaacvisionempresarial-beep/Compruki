import { createAdminSupabase } from "@/lib/supabase/admin";
import { listOrders } from "@/server/order-store";
import { getPilotTenantId } from "@/server/tenant";

export async function loadReconcileData() {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const [orders, links] = await Promise.all([
    listOrders(), supabase.from("provider_order_links").select("id, order_id, order_number, sync_status, external_order_id, idempotency_key").eq("tenant_id", tenantId).eq("provider", "dropi").limit(200),
  ]);
  return { tenantId, supabase, orders, links };
}
