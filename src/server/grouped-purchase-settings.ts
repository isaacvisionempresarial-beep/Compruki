import { createAdminSupabase } from "@/lib/supabase/admin";
import { clampGroupedPercent } from "@/lib/grouped-purchase-math";
import {
  DEFAULT_GROUPED_PURCHASE_SETTINGS,
  type GroupedPurchaseDiscountMode,
  type GroupedPurchaseSettings,
} from "@/lib/grouped-purchase-types";
import { getPilotTenantId } from "@/server/tenant";

function mapMode(raw: unknown): GroupedPurchaseDiscountMode {
  return raw === "percent" ? "percent" : "fixed";
}

function mapSettings(row: Record<string, unknown> | null | undefined): GroupedPurchaseSettings {
  if (!row) return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
  return {
    enabled: row.enabled !== false,
    mode: mapMode(row.discount_mode),
    sameShipDiscountCop: Number(
      row.same_ship_discount_cop ?? DEFAULT_GROUPED_PURCHASE_SETTINGS.sameShipDiscountCop,
    ),
    sameShipDiscountPercent: clampGroupedPercent(
      Number(row.same_ship_discount_percent ?? DEFAULT_GROUPED_PURCHASE_SETTINGS.sameShipDiscountPercent),
    ),
  };
}

function missing033Columns(message: string) {
  return /discount_mode|same_ship_discount_percent|schema cache|does not exist/i.test(message);
}

export async function getGroupedPurchaseSettings(tenantId?: string): Promise<GroupedPurchaseSettings> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const sb = createAdminSupabase();
    const full = await sb
      .from("grouped_purchase_settings")
      .select("enabled, discount_mode, same_ship_discount_cop, same_ship_discount_percent")
      .eq("tenant_id", id)
      .maybeSingle();
    if (full.error && missing033Columns(full.error.message)) {
      const basic = await sb
        .from("grouped_purchase_settings")
        .select("enabled, same_ship_discount_cop")
        .eq("tenant_id", id)
        .maybeSingle();
      if (basic.error) return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
      if (!basic.data) {
        await sb.from("grouped_purchase_settings").upsert({ tenant_id: id }, { onConflict: "tenant_id" });
        return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
      }
      return mapSettings(basic.data as Record<string, unknown>);
    }
    if (full.error) return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
    if (!full.data) {
      await sb.from("grouped_purchase_settings").upsert({ tenant_id: id }, { onConflict: "tenant_id" });
      return { ...DEFAULT_GROUPED_PURCHASE_SETTINGS };
    }
    return mapSettings(full.data as Record<string, unknown>);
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
    const mode: GroupedPurchaseDiscountMode = input.mode === "percent" ? "percent" : "fixed";
    const sb = createAdminSupabase();
    const fullPayload = {
      tenant_id: id,
      enabled: Boolean(input.enabled),
      discount_mode: mode,
      same_ship_discount_cop: Math.max(0, Math.min(1_000_000, Math.floor(input.sameShipDiscountCop))),
      same_ship_discount_percent: clampGroupedPercent(input.sameShipDiscountPercent),
      updated_at: new Date().toISOString(),
    };
    const full = await sb.from("grouped_purchase_settings").upsert(fullPayload, { onConflict: "tenant_id" });
    if (full.error && missing033Columns(full.error.message)) {
      if (mode === "percent") {
        return {
          error:
            "Falta la migración 033 en Supabase (columnas discount_mode / same_ship_discount_percent). Aplícala para guardar porcentaje.",
        };
      }
      const basic = await sb.from("grouped_purchase_settings").upsert(
        {
          tenant_id: id,
          enabled: Boolean(input.enabled),
          same_ship_discount_cop: Math.max(0, Math.min(1_000_000, Math.floor(input.sameShipDiscountCop))),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "tenant_id" },
      );
      return { error: basic.error?.message ?? null };
    }
    return { error: full.error?.message ?? null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar compras agrupadas." };
  }
}
