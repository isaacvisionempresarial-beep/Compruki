import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingWhatsAppBotSettingsTable, WHATSAPP_BOT_SETTINGS_DEFAULTS } from "@/server/whatsapp-bot-settings-map";
export async function updateWhatsAppBotSettings(input: {
  enabled?: boolean; handoffRetryMinutes?: number; handoffEscalateMinutes?: number; dailySendCap?: number; reengageEnabled?: boolean; reengageHoursBeforeClose?: number;
}): Promise<{ error: string | null }> {
  const tenantId = await getPilotTenantId(), defaults = WHATSAPP_BOT_SETTINGS_DEFAULTS, clamp = (min: number, max: number, value: unknown) => Math.min(max, Math.max(min, Number(value)));
  const retry = clamp(1, 24 * 60, input.handoffRetryMinutes ?? defaults.handoffRetryMinutes), escalate = clamp(retry, 24 * 60, input.handoffEscalateMinutes ?? defaults.handoffEscalateMinutes);
  const { error } = await createAdminSupabase().from("whatsapp_bot_settings").upsert({
    tenant_id: tenantId, enabled: input.enabled !== false, handoff_retry_minutes: retry, handoff_escalate_minutes: escalate, reengage_enabled: input.reengageEnabled !== false,
    daily_send_cap: clamp(0, 5000, input.dailySendCap ?? defaults.dailySendCap), reengage_hours_before_close: clamp(0.5, 12, input.reengageHoursBeforeClose ?? defaults.reengageHoursBeforeClose), updated_at: new Date().toISOString(),
  });
  return { error: error ? (missingWhatsAppBotSettingsTable(error.message) ? "Falta la migración 024_whatsapp_bot_faq.sql." : error.message) : null };
}
