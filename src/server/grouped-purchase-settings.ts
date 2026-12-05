import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  DEFAULT_GROUPED_PURCHASE_SETTINGS,
  type GroupedPurchaseSettings,
} from "@/lib/grouped-purchase-types";
import { getPilotTenantId } from "@/server/tenant";

function mapSettings(row: Record<string, unknown> | null | undefined): GroupedPurchaseSettings {
  if (!row) return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
  return {
    enabled: row.enabled !== false,
    sameShipDiscountCop: Number(
      row.same_ship_discount_cop ?? DEFAULT_GROUPED_PURCHASE_SETTINGS.sameShipDiscountCop,
    ),
  };
}

export async function getGroupedPurchaseSettings(tenantId?: string): Promise<GroupedPurchaseSettings> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("grouped_purchase_settings")
      .select("enabled, same_ship_discount_cop")
      .eq("tenant_id", id)
      .maybeSingle();
    if (error) return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
    if (!data) {
      await createAdminSupabase()
        .from("grouped_purchase_settings")
        .upsert({ tenant_id: id }, { onConflict: "tenant_id" });
      return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
    }
    return mapSettings(data as Record<string, unknown>);
  } catch {
    return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
  }
}

export async function saveGroupedPurchaseSettings(
  input: GroupedPurchaseSettings,
  tenantId?: string,
): Promise<{ error: string | null }> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const payload = {
      tenant_id: id,
      enabled: Boolean(input.enabled),
      same_ship_discount_cop: Math.max(0, Math.min(1_000_000, Math.floor(input.sameShipDiscountCop))),
      updated_at: new Date().toISOString(),
    };
    const { error } = await createAdminSupabase()
      .from("grouped_purchase_settings")
      .upsert(payload, { onConflict: "tenant_id" });
    return { error: error?.message ?? null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar compras agrupadas." };
  }
}
