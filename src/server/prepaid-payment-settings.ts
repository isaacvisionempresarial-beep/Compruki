import { createAdminSupabase } from "@/lib/supabase/admin";
import { clampPrepaidPercent } from "@/lib/prepaid-payment-math";
import {
  DEFAULT_PREPAID_PAYMENT_SETTINGS,
  type PrepaidPaymentSettings,
} from "@/lib/prepaid-payment-types";
import { getPilotTenantId } from "@/server/tenant";

function mapSettings(row: Record<string, unknown> | null | undefined): PrepaidPaymentSettings {
  if (!row) return { ...DEFAULT_PREPAID_PAYMENT_SETTINGS };
  return {
    enabled: row.enabled === true,
    discountPercent: clampPrepaidPercent(
      Number(row.discount_percent ?? DEFAULT_PREPAID_PAYMENT_SETTINGS.discountPercent),
    ),
  };
}

export async function getPrepaidPaymentSettings(tenantId?: string): Promise<PrepaidPaymentSettings> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { data, error } = await createAdminSupabase()
      .from("prepaid_payment_settings")
      .select("enabled, discount_percent")
      .eq("tenant_id", id)
      .maybeSingle();
    if (error) return { ...DEFAULT_PREPAID_PAYMENT_SETTINGS };
    if (!data) {
      await createAdminSupabase()
        .from("prepaid_payment_settings")
        .upsert({ tenant_id: id }, { onConflict: "tenant_id" });
      return { ...DEFAULT_PREPAID_PAYMENT_SETTINGS };
    }
    return mapSettings(data as Record<string, unknown>);
  } catch {
    return { ...DEFAULT_PREPAID_PAYMENT_SETTINGS };
  }
}

export async function savePrepaidPaymentSettings(
  input: PrepaidPaymentSettings,
  tenantId?: string,
): Promise<{ error: string | null }> {
  try {
    const id = tenantId ?? (await getPilotTenantId());
    const { error } = await createAdminSupabase().from("prepaid_payment_settings").upsert(
      {
        tenant_id: id,
        enabled: Boolean(input.enabled),
        discount_percent: clampPrepaidPercent(input.discountPercent),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "tenant_id" },
    );
    if (error && /prepaid_payment_settings|schema cache|does not exist/i.test(error.message)) {
      return {
        error: "Falta la migración 034_prepaid_payment_settings.sql en Supabase. Aplícala para guardar prepago.",
      };
    }
    return { error: error?.message ?? null };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "No se pudo guardar el pago anticipado." };
  }
}

export async function probePrepaidPaymentSettings(): Promise<boolean> {
  try {
    const { error } = await createAdminSupabase()
      .from("prepaid_payment_settings")
      .select("tenant_id, discount_percent")
      .limit(1);
    return !error || !/prepaid_payment_settings|schema cache|does not exist/i.test(error.message);
  } catch {
    return false;
  }
}
