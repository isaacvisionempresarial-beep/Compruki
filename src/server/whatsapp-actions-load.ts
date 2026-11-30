import { assertPanelAccess } from "@/server/panel-auth";
import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
  type RecentWaMessage,
  type WhatsAppConnectionState,
} from "@/server/whatsapp/connection";
import { metaWaConfigured, requireMetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import { siteUrl } from "@/lib/site-url";
import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions-types";

export async function loadManagedTemplates(): Promise<WhatsAppTemplateRow[]> {
  if (!metaWaConfigured()) return [];
  try {
    const env = requireMetaWaEnv();
    if (!env.businessAccountId) return [];
    return await listWhatsAppTemplates(env);
  } catch {
    return [];
  }
}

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