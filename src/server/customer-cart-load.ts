import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingCartTable, type CustomerCartLine } from "@/server/customer-cart-types";
import { mapCartRow } from "@/server/customer-cart-load-row";
export async function loadCustomerCart(userId: string): Promise<CustomerCartLine[]> {
  try {
    const tenantId = await getPilotTenantId(); const supabase = createAdminSupabase();
    const { data, error } = await supabase.from("customer_cart_items").select("sku, quantity, variant, size_kind").eq("user_id", userId).eq("tenant_id", tenantId);
    if (error) { if (missingCartTable(error.message)) return []; throw new Error(error.message); }
    return (data ?? []).map((row) => mapCartRow(row));
  } catch { return []; }
}
