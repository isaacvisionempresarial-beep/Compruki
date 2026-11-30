import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";

export type WhatsAppBotSettings = {
  tenantId: string;
  enabled: boolean;
  handoffRetryMinutes: number;
  handoffEscalateMinutes: number;
  dailySendCap: number;
  reengageEnabled: boolean;
  reengageHoursBeforeClose: number;
  tableReady: boolean;
};

const DEFAULTS: Omit<WhatsAppBotSettings, "tenantId" | "tableReady"> = {
  enabled: true,
  handoffRetryMinutes: 15,
  handoffEscalateMinutes: 45,
  dailySendCap: 200,
  reengageEnabled: true,
  reengageHoursBeforeClose: 2,
};

function missingSettingsTable(message: string) {
  return /whatsapp_bot_settings|schema cache|does not exist/i.test(message);
}

function mapRow(tenantId: string, row: Record<string, unknown> | null): WhatsAppBotSettings {
  if (!row) {
    return { tenantId, tableReady: true, ...DEFAULTS };
  }
  return {
    tenantId,
    tableReady: true,
    enabled: row.enabled !== false,
    handoffRetryMinutes: Math.max(1, Number(row.handoff_retry_minutes ?? DEFAULTS.handoffRetryMinutes)),
    handoffEscalateMinutes: Math.max(
      1,
      Number(row.handoff_escalate_minutes ?? DEFAULTS.handoffEscalateMinutes),
    ),
    dailySendCap: Math.max(0, Number(row.daily_send_cap ?? DEFAULTS.dailySendCap)),
    reengageEnabled: row.reengage_enabled !== false,
    reengageHoursBeforeClose: Math.max(
      0.5,
      Number(row.reengage_hours_before_close ?? DEFAULTS.reengageHoursBeforeClose),
    ),
  };
}

export async function readWhatsAppBotSettings(tenantId?: string): Promise<WhatsAppBotSettings> {
  const id = tenantId ?? (await getPilotTenantId());
  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase
      .from("whatsapp_bot_settings")
      .select(
        "tenant_id, enabled, handoff_retry_minutes, handoff_escalate_minutes, daily_send_cap, reengage_enabled, reengage_hours_before_close",
      )
      .eq("tenant_id", id)
      .maybeSingle();
    if (error) {
      if (missingSettingsTable(error.message)) {
        return { tenantId: id, tableReady: false, ...DEFAULTS, enabled: false };
      }
      return { tenantId: id, tableReady: true, ...DEFAULTS };
    }
    if (!data) {
      await supabase.from("whatsapp_bot_settings").upsert({
        tenant_id: id,
        enabled: DEFAULTS.enabled,
        updated_at: new Date().toISOString(),
      });
      return { tenantId: id, tableReady: true, ...DEFAULTS };
    }
    return mapRow(id, data as Record<string, unknown>);
  } catch {
    return { tenantId: id, tableReady: false, ...DEFAULTS, enabled: false };
  }
}

export async function updateWhatsAppBotSettings(input: {
  enabled?: boolean;
  handoffRetryMinutes?: number;
  handoffEscalateMinutes?: number;
  dailySendCap?: number;
  reengageEnabled?: boolean;
  reengageHoursBeforeClose?: number;
}): Promise<{ error: string | null }> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const retry = Math.min(
    24 * 60,
    Math.max(1, Number(input.handoffRetryMinutes ?? DEFAULTS.handoffRetryMinutes)),
  );
  const escalate = Math.min(
    24 * 60,
    Math.max(retry, Number(input.handoffEscalateMinutes ?? DEFAULTS.handoffEscalateMinutes)),
  );
  const { error } = await supabase.from("whatsapp_bot_settings").upsert({
    tenant_id: tenantId,
    enabled: input.enabled !== false,
    handoff_retry_minutes: retry,
    handoff_escalate_minutes: escalate,
    daily_send_cap: Math.min(5000, Math.max(0, Number(input.dailySendCap ?? DEFAULTS.dailySendCap))),
    reengage_enabled: input.reengageEnabled !== false,
    reengage_hours_before_close: Math.min(
      12,
      Math.max(0.5, Number(input.reengageHoursBeforeClose ?? DEFAULTS.reengageHoursBeforeClose)),
    ),
    updated_at: new Date().toISOString(),
  });
  if (error) {
    if (missingSettingsTable(error.message)) {
      return { error: "Falta la migración 024_whatsapp_bot_faq.sql." };
    }
    return { error: error.message };
  }
  return { error: null };
}
