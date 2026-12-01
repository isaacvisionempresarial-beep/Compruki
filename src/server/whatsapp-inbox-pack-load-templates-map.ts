import type { listWhatsAppTemplates } from "@/server/whatsapp/meta-client";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-pack-types";

export function approvedTemplateOptions(rows: Awaited<ReturnType<typeof listWhatsAppTemplates>>): InboxTemplateOption[] {
  return rows
    .filter((row) => row.name && row.language)
    .filter((row) => !String(row.status || "") || String(row.status).toUpperCase() === "APPROVED")
    .map((row) => ({
      name: String(row.name), language: String(row.language), status: String(row.status || "APPROVED"),
      category: String(row.category || ""), body: String(row.body || ""),
    }));
}
