export type WhatsAppBotSettings = {
  tenantId: string; enabled: boolean; handoffRetryMinutes: number; handoffEscalateMinutes: number; dailySendCap: number; reengageEnabled: boolean; reengageHoursBeforeClose: number; tableReady: boolean;
};
export const WHATSAPP_BOT_SETTINGS_DEFAULTS: Omit<WhatsAppBotSettings, "tenantId" | "tableReady"> = {
  enabled: true, handoffRetryMinutes: 15, handoffEscalateMinutes: 45, dailySendCap: 200, reengageEnabled: true, reengageHoursBeforeClose: 2,
};
export const missingWhatsAppBotSettingsTable = (message: string) => /whatsapp_bot_settings|schema cache|does not exist/i.test(message);
export function mapWhatsAppBotSettingsRow(tenantId: string, row: Record<string, unknown> | null): WhatsAppBotSettings {
  if (!row) return { tenantId, tableReady: true, ...WHATSAPP_BOT_SETTINGS_DEFAULTS };
  const d = WHATSAPP_BOT_SETTINGS_DEFAULTS;
  return { tenantId, tableReady: true, enabled: row.enabled !== false, handoffRetryMinutes: Math.max(1, Number(row.handoff_retry_minutes ?? d.handoffRetryMinutes)),
    handoffEscalateMinutes: Math.max(1, Number(row.handoff_escalate_minutes ?? d.handoffEscalateMinutes)), dailySendCap: Math.max(0, Number(row.daily_send_cap ?? d.dailySendCap)),
    reengageEnabled: row.reengage_enabled !== false, reengageHoursBeforeClose: Math.max(0.5, Number(row.reengage_hours_before_close ?? d.reengageHoursBeforeClose)) };
}
