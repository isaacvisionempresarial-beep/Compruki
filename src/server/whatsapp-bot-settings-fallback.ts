import type { createAdminSupabase } from "@/lib/supabase/admin";
import { WHATSAPP_BOT_SETTINGS_DEFAULTS, type WhatsAppBotSettings } from "@/server/whatsapp-bot-settings-map";

export const WHATSAPP_BOT_SETTINGS_COLUMNS =
  "tenant_id, enabled, handoff_retry_minutes, handoff_escalate_minutes, daily_send_cap, reengage_enabled, reengage_hours_before_close";

export function botSettingsFallback(tenantId: string, tableReady: boolean, disabled = false): WhatsAppBotSettings {
  return { tenantId, tableReady, ...WHATSAPP_BOT_SETTINGS_DEFAULTS, ...(disabled ? { enabled: false } : {}) };
}

export async function seedBotSettingsDefaults(supabase: ReturnType<typeof createAdminSupabase>, tenantId: string) {
  await supabase.from("whatsapp_bot_settings").upsert({
    tenant_id: tenantId, enabled: WHATSAPP_BOT_SETTINGS_DEFAULTS.enabled, updated_at: new Date().toISOString(),
  });
}
