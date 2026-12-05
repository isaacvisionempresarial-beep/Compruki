import { createAdminSupabase } from "@/lib/supabase/admin";
import { DEFAULT_LOYALTY_SETTINGS, type LoyaltySettings } from "@/lib/loyalty-types";
import { getPilotTenantId } from "@/server/tenant";

function mapSettings(row: Record<string, unknown> | null | undefined): LoyaltySettings {
  if (!row) return { ...DEFAULT_LOYALTY_SETTINGS };
  return {
    enabled: row.enabled !== false,
    pointsPer1000Cop: Number(row.points_per_1000_cop ?? DEFAULT_LOYALTY_SETTINGS.pointsPer1000Cop),
    copPerPoint: Number(row.cop_per_point ?? DEFAULT_LOYALTY_SETTINGS.copPerPoint),
    minRedeemPoints: Number(row.min_redeem_points ?? DEFAULT_LOYALTY_SETTINGS.minRedeemPoints),
    maxRedeemPercent: Number(row.max_redeem_percent ?? DEFAULT_LOYALTY_SETTINGS.maxRedeemPercent),
    excludeShipping: row.exclude_shipping !== false,
  };
}

export async function getLoyaltySettings(tenantId?: string): Promise<LoyaltySettings> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("loyalty_settings")
      .select("enabled, points_per_1000_cop, cop_per_point, min_redeem_points, max_redeem_percent, exclude_shipping")
      .eq("tenant_id", id)
      .maybeSingle();
    if (error) return { ...DEFAULT_LOYALTY_SETTINGS };
    if (!data) {
      await createAdminSupabase().from("loyalty_settings").upsert({ tenant_id: id }, { onConflict: "tenant_id" });
      return { ...DEFAULT_LOYALTY_SETTINGS };
    }
    return mapSettings(data as Record<string, unknown>);
  } catch {
    return { ...DEFAULT_LOYALTY_SETTINGS };
  }
}

export async function saveLoyaltySettings(
  input: LoyaltySettings,
  tenantId?: string,
): Promise<{ error: string | null }> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const payload = {
      tenant_id: id,
      enabled: Boolean(input.enabled),
      points_per_1000_cop: Math.max(0, Math.min(100000, Math.floor(input.pointsPer1000Cop))),
      cop_per_point: Math.max(1, Math.min(100000, Math.floor(input.copPerPoint))),
      min_redeem_points: Math.max(0, Math.min(1000000, Math.floor(input.minRedeemPoints))),
      max_redeem_percent: Math.max(0, Math.min(100, Math.floor(input.maxRedeemPercent))),
      exclude_shipping: Boolean(input.excludeShipping),
      updated_at: new Date().toISOString(),
    };
    const { error } = await createAdminSupabase().from("loyalty_settings").upsert(payload, { onConflict: "tenant_id" });
    return { error: error?.message ?? null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar puntos." };
  }
}
