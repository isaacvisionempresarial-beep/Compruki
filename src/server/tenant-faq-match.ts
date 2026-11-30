import { foldFaqText, type TenantFaqEntry } from "@/server/tenant-faq-types";

/** Mejor FAQ habilitada para el texto del cliente (keywords + pregunta). */
export function matchTenantFaq(
  entries: TenantFaqEntry[],
  raw: string,
): TenantFaqEntry | null {
  const q = foldFaqText(raw).trim();
  if (!q || entries.length === 0) return null;
  let best: { entry: TenantFaqEntry; score: number } | null = null;
  for (const entry of entries) {
    if (!entry.enabled || !entry.answer.trim()) continue;
    let score = 0;
    const keys = foldFaqText(entry.keywords)
      .split(/[,;|/]+/)
      .map((part) => part.trim())
      .filter(Boolean);
    for (const key of keys) {
      if (key.length >= 3 && q.includes(key)) score += key.length >= 6 ? 3 : 2;
    }
    const questionFold = foldFaqText(entry.question);
    for (const token of questionFold.split(/\s+/).filter((t) => t.length >= 4)) {
      if (q.includes(token)) score += 1;
    }
    if (score <= 0) continue;
    if (!best || score > best.score) best = { entry, score };
  }
  return best && best.score >= 2 ? best.entry : null;
}
