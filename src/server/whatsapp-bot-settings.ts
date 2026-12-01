import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  mapWhatsAppBotSettingsRow,
  missingWhatsAppBotSettingsTable,
  WHATSAPP_BOT_SETTINGS_DEFAULTS,
  type WhatsAppBotSettings,
} from "@/server/whatsapp-bot-settings-map";

export type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings-map";
export { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings-update";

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
      if (missingWhatsAppBotSettingsTable(error.message)) {
        return { tenantId: id, tableReady: false, ...WHATSAPP_BOT_SETTINGS_DEFAULTS, enabled: false };
      }
      return { tenantId: id, tableReady: true, ...WHATSAPP_BOT_SETTINGS_DEFAULTS };
    }
    if (!data) {
      await supabase.from("whatsapp_bot_settings").upsert({
        tenant_id: id,
        enabled: WHATSAPP_BOT_SETTINGS_DEFAULTS.enabled,
        updated_at: new Date().toISOString(),
      });
      return { tenantId: id, tableReady: true, ...WHATSAPP_BOT_SETTINGS_DEFAULTS };
    }
    return mapWhatsAppBotSettingsRow(id, data as Record<string, unknown>);
  } catch {
    return { tenantId: id, tableReady: false, ...WHATSAPP_BOT_SETTINGS_DEFAULTS, enabled: false };
  }
}
