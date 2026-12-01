import type { MetaWaEnv } from "@/server/whatsapp/env";
import type { WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client-types";
import { metaRequest } from "@/server/whatsapp/meta-client-request";

export async function listWhatsAppTemplates(env: MetaWaEnv): Promise<WhatsAppTemplateInfo[]> {
  if (!env.businessAccountId) return [];
  const result = await metaRequest(
    env,
    `${env.businessAccountId}/message_templates?limit=100&fields=id,name,language,status,category,rejected_reason,components`,
    "GET",
  );
  const rows = Array.isArray(result.data) ? result.data : [];
  return rows
    .filter((row) => row.name)
    .map((row) => ({
      id: String(row.id || ""),
      name: String(row.name || ""),
      language: String(row.language || ""),
      status: String(row.status || ""),
      category: String(row.category || ""),
      body: row.components?.find((part) => part.type === "BODY")?.text || "",
      rejectedReason: String(row.rejected_reason || ""),
    }));
}
