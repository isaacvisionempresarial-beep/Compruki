import type { metaRequest } from "@/server/whatsapp/meta-client-request";
import type { WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client-types";
type TemplateRow = Extract<Awaited<ReturnType<typeof metaRequest>>["data"], unknown[]>[number];
export function mapTemplateRow(row: TemplateRow): WhatsAppTemplateInfo {
  return {
    id: String(row.id || ""), name: String(row.name || ""), language: String(row.language || ""), status: String(row.status || ""), category: String(row.category || ""),
    body: row.components?.find((part) => part.type === "BODY")?.text || "", rejectedReason: String(row.rejected_reason || ""),
  };
}
