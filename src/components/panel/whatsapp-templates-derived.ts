import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export { sortWhatsAppTemplates } from "@/components/panel/whatsapp-templates-derived-sort";

export function draftBodyPositions(draftBody: string) {
  return [
    ...new Set([...draftBody.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]))),
  ].sort((a, b) => a - b);
}

export function computeTemplateStats(templates: WhatsAppTemplateRow[]) {
  let approved = 0;
  let pending = 0;
  let rejected = 0;
  let approvedEs = 0;
  for (const item of templates) {
    const status = item.status.toUpperCase();
    if (status === "APPROVED") {
      approved += 1;
      if (/^es(_|$)/i.test(item.language || "")) approvedEs += 1;
    } else if (status === "PENDING" || status === "IN_APPEAL") pending += 1;
    else if (status === "REJECTED" || status === "DISABLED") rejected += 1;
  }
  return { approved, approvedEs, pending, rejected, total: templates.length };
}

export function pickSaludoTemplate(templates: WhatsAppTemplateRow[]) {
  const matches = templates.filter((item) => /^saludo/i.test(item.name));
  if (!matches.length) return null;
  const rank = (item: (typeof matches)[number]) => {
    const status = item.status.toUpperCase();
    const lang = (item.language || "").toLowerCase();
    const statusScore =
      status === "APPROVED" ? 0 : status === "PENDING" || status === "IN_APPEAL" ? 1 : 2;
    const langScore = lang === "es" || lang.startsWith("es_") ? 0 : lang.startsWith("en") ? 2 : 1;
    return statusScore * 10 + langScore;
  };
  return [...matches].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))[0];
}