import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export function pickSaludoTemplate(templates: WhatsAppTemplateRow[]) {
  const matches = templates.filter((item) => /^saludo/i.test(item.name));
  if (!matches.length) return null;
  const rank = (item: (typeof matches)[number]) => {
    const status = item.status.toUpperCase(); const lang = (item.language || "").toLowerCase();
    const statusScore = status === "APPROVED" ? 0 : status === "PENDING" || status === "IN_APPEAL" ? 1 : 2;
    const langScore = lang === "es" || lang.startsWith("es_") ? 0 : lang.startsWith("en") ? 2 : 1;
    return statusScore * 10 + langScore;
  };
  return [...matches].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))[0];
}
