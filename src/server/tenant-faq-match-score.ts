import { foldFaqText, type TenantFaqEntry } from "@/server/tenant-faq-types";

/** Puntaje de una FAQ contra el texto ya normalizado del cliente (keywords + pregunta). */
export function scoreFaqEntry(entry: TenantFaqEntry, q: string): number {
  let score = 0;
  const keys = foldFaqText(entry.keywords).split(/[,;|/]+/).map((part) => part.trim()).filter(Boolean);
  for (const key of keys) if (key.length >= 3 && q.includes(key)) score += key.length >= 6 ? 3 : 2;
  for (const token of foldFaqText(entry.question).split(/\s+/).filter((t) => t.length >= 4)) if (q.includes(token)) score += 1;
  return score;
}
