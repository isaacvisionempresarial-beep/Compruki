import { assertPanelAccess } from "@/server/panel-auth";
import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
  type RecentWaMessage,
  type WhatsAppConnectionState,
} from "@/server/whatsapp/connection";
import { siteUrl } from "@/lib/site-url";
import { loadManagedTemplates } from "@/server/whatsapp-actions-load-templates";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions-types";

export { loadManagedTemplates };

export async function loadWhatsAppPanelData(): Promise<{
  connection: WhatsAppConnectionState;
  recent: RecentWaMessage[];
  templates: WhatsAppTemplateRow[];
  webhookUrl: string;
}> {
  const access = await assertPanelAccess();
  if (!access) {
    return {
      connection: await readWhatsAppConnection(),
      recent: [],
      templates: [],
      webhookUrl: siteUrl("/api/whatsapp/webhook"),
    };
  }
  const [connection, recent, templates] = await Promise.all([
    readWhatsAppConnection(access.tenantId),
    listRecentWhatsAppMessages(access.tenantId, 25),
    loadManagedTemplates(),
  ]);
  return {
    connection,
    recent,
    templates,
    webhookUrl: siteUrl("/api/whatsapp/webhook"),
  };
}