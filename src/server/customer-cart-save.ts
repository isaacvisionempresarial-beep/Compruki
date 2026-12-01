import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingCartTable, type CustomerCartLine } from "@/server/customer-cart-types";

export { mergeCartLines } from "@/server/customer-cart-save-merge";

export async function saveCustomerCart(userId: string, lines: CustomerCartLine[]) {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error: delError } = await supabase
      .from("customer_cart_items")
      .delete()
      .eq("user_id", userId)
      .eq("tenant_id", tenantId);
    if (delError) {
      if (missingCartTable(delError.message)) return { error: null as string | null, skipped: true };
      return { error: delError.message, skipped: false };
    }

    if (lines.length === 0) return { error: null, skipped: false };

    const rows = lines.map((line) => ({
      user_id: userId,
      tenant_id: tenantId,
      sku: line.sku,
      quantity: Math.min(5, Math.max(1, line.quantity)),
      variant: line.variant ?? "",
      size_kind: line.sizeKind ?? null,
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase.from("customer_cart_items").insert(rows);
    if (error) return { error: error.message, skipped: false };
    return { error: null, skipped: false };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "No se pudo guardar el carrito.", skipped: false };
  }
}
