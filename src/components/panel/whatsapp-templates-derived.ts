import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export { sortWhatsAppTemplates } from "@/components/panel/whatsapp-templates-derived-sort";
export { pickSaludoTemplate } from "@/components/panel/whatsapp-templates-derived-saludo";

export function draftBodyPositions(draftBody: string) { return [...new Set([...draftBody.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1])))].sort((a, b) => a - b); }

export function computeTemplateStats(templates: WhatsAppTemplateRow[]) {
  let approved = 0; let pending = 0; let rejected = 0; let approvedEs = 0;
  for (const item of templates) {
    const status = item.status.toUpperCase();
    if (status === "APPROVED") { approved += 1; if (/^es(_|$)/i.test(item.language || "")) approvedEs += 1; } else if (status === "PENDING" || status === "IN_APPEAL") pending += 1;
    else if (status === "REJECTED" || status === "DISABLED") rejected += 1;
  }
  return { approved, approvedEs, pending, rejected, total: templates.length };
}
