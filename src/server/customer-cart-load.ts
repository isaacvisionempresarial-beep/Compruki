import { isSizeKind, type SizeKind } from "@/lib/catalog";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingCartTable, type CustomerCartLine } from "@/server/customer-cart-types";

export async function loadCustomerCart(userId: string): Promise<CustomerCartLine[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("customer_cart_items")
      .select("sku, quantity, variant, size_kind")
      .eq("user_id", userId)
      .eq("tenant_id", tenantId);
    if (error) {
      if (missingCartTable(error.message)) return [];
      throw new Error(error.message);
    }
    return (data ?? []).map((row) => ({
      sku: String(row.sku),
      quantity: Math.min(5, Math.max(1, Number(row.quantity) || 1)),
      variant: typeof row.variant === "string" ? row.variant : "",
      ...(isSizeKind(row.size_kind) ? { sizeKind: row.size_kind as SizeKind } : {}),
    }));
  } catch {
    return [];
  }
}
