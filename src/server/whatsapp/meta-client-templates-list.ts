import type { MetaWaEnv } from "@/server/whatsapp/env";
import type { WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";
import { mapTemplateRow } from "@/server/whatsapp/meta-client-templates-row";
export async function listWhatsAppTemplates(env: MetaWaEnv): Promise<WhatsAppTemplateInfo[]> {
  if (!env.businessAccountId) return [];
  const url = `${env.businessAccountId}/message_templates?limit=100&fields=id,name,language,status,category,rejected_reason,components`;
  const result = await metaRequest(env, url, "GET"); const rows = Array.isArray(result.data) ? result.data : [];
  return rows.filter((row) => row.name).map((row) => mapTemplateRow(row));
}
