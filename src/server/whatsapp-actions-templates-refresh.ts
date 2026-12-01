import {
  listRecentWhatsAppMessages,
  readWhatsAppConnection,
} from "@/server/whatsapp/connection";
import type { MetaWaEnv } from "@/server/whatsapp/env";
import { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import type { WhatsAppActionState } from "@/server/whatsapp-actions-types";

export async function whatsAppTemplatesPanelState(
  tenantId: string,
  env: MetaWaEnv,
): Promise<WhatsAppActionState> {
  const templates = await listWhatsAppTemplates(env);
  const [connection, recent] = await Promise.all([
    readWhatsAppConnection(tenantId),
    listRecentWhatsAppMessages(tenantId, 25),
  ]);
  return {
    error: null,
    ok: `${templates.length} plantilla(s) en Meta.`,
    connection,
    templates,
    recent,
  };
}