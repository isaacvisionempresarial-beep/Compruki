import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { missingWhatsAppBotSettingsTable, WHATSAPP_BOT_SETTINGS_DEFAULTS } from "@/server/whatsapp-bot-settings-map";

export async function updateWhatsAppBotSettings(input: {
  enabled?: boolean; handoffRetryMinutes?: number; handoffEscalateMinutes?: number;
  dailySendCap?: number; reengageEnabled?: boolean; reengageHoursBeforeClose?: number;
}): Promise<{ error: string | null }> {
  const tenantId = await getPilotTenantId();
  const supabase = createAdminSupabase();
  const defaults = WHATSAPP_BOT_SETTINGS_DEFAULTS;
  const retry = Math.min(24 * 60, Math.max(1, Number(input.handoffRetryMinutes ?? defaults.handoffRetryMinutes)));
  const escalate = Math.min(24 * 60, Math.max(retry, Number(input.handoffEscalateMinutes ?? defaults.handoffEscalateMinutes)));
  const { error } = await supabase.from("whatsapp_bot_settings").upsert({
    tenant_id: tenantId,
    enabled: input.enabled !== false,
    handoff_retry_minutes: retry,
    handoff_escalate_minutes: escalate,
    daily_send_cap: Math.min(5000, Math.max(0, Number(input.dailySendCap ?? defaults.dailySendCap))),
    reengage_enabled: input.reengageEnabled !== false,
    reengage_hours_before_close: Math.min(12, Math.max(0.5, Number(input.reengageHoursBeforeClose ?? defaults.reengageHoursBeforeClose))),
    updated_at: new Date().toISOString(),
  });
  if (error) {
    const missing = missingWhatsAppBotSettingsTable(error.message);
    return { error: missing ? "Falta la migración 024_whatsapp_bot_faq.sql." : error.message };
  }
  return { error: null };
}
