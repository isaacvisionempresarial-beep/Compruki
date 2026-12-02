import { getPilotTenantId } from "@/server/tenant";
import type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings-map";
import { readBotSettingsFor } from "@/server/whatsapp-bot-settings-read";
export type { WhatsAppBotSettings } from "@/server/whatsapp-bot-settings-map";
export { updateWhatsAppBotSettings } from "@/server/whatsapp-bot-settings-update";
export async function readWhatsAppBotSettings(tenantId?: string): Promise<WhatsAppBotSettings> {
  return readBotSettingsFor(tenantId ?? (await getPilotTenantId()));
}
