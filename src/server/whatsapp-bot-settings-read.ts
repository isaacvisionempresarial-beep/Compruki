import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapWhatsAppBotSettingsRow, missingWhatsAppBotSettingsTable, type WhatsAppBotSettings } from "@/server/whatsapp-bot-settings-map";
import { WHATSAPP_BOT_SETTINGS_COLUMNS, botSettingsFallback, seedBotSettingsDefaults } from "@/server/whatsapp-bot-settings-fallback";
export async function readBotSettingsFor(id: string): Promise<WhatsAppBotSettings> {
  try {
    const supabase = createAdminSupabase(); const { data, error } = await supabase.from("whatsapp_bot_settings").select(WHATSAPP_BOT_SETTINGS_COLUMNS).eq("tenant_id", id).maybeSingle();
    const missing = error ? missingWhatsAppBotSettingsTable(error.message) : false;
    if (error) return botSettingsFallback(id, !missing, missing);
    if (!data) { await seedBotSettingsDefaults(supabase, id); return botSettingsFallback(id, true); }
    return mapWhatsAppBotSettingsRow(id, data as Record<string, unknown>);
  } catch { return botSettingsFallback(id, false, true); }
}
