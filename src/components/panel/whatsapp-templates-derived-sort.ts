import type { WhatsAppTemplateRow } from "@/server/whatsapp-actions";

export function sortWhatsAppTemplates(templates: WhatsAppTemplateRow[]) {
  const langScore = (language: string) => {
    const lang = (language || "").toLowerCase();
    if (lang === "es" || lang.startsWith("es_")) return 0;
    if (lang.startsWith("en")) return 2;
    return 1;
  };
  const statusScore = (status: string) => {
    const value = status.toUpperCase();
    if (value === "APPROVED") return 0;
    if (value === "PENDING" || value === "IN_APPEAL") return 1;
    return 2;
  };
  return [...templates].sort((a, b) => {
    const aSaludo = /^saludo/i.test(a.name) ? 0 : 1;
    const bSaludo = /^saludo/i.test(b.name) ? 0 : 1;
    if (aSaludo !== bSaludo) return aSaludo - bSaludo;
    const byLang = langScore(a.language) - langScore(b.language);
    if (byLang) return byLang;
    const byStatus = statusScore(a.status) - statusScore(b.status);
    if (byStatus) return byStatus;
    return a.name.localeCompare(b.name) || a.language.localeCompare(b.language);
  });
}