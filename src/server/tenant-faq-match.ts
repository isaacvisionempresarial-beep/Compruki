import { foldFaqText, type TenantFaqEntry } from "@/server/tenant-faq-types";
import { scoreFaqEntry } from "@/server/tenant-faq-match-score";

/** Mejor FAQ habilitada para el texto del cliente (keywords + pregunta). */
export function matchTenantFaq(entries: TenantFaqEntry[], raw: string): TenantFaqEntry | null {
  const q = foldFaqText(raw).trim();
  if (!q || entries.length === 0) return null;
  let best: { entry: TenantFaqEntry; score: number } | null = null;
  for (const entry of entries) {
    const score = entry.enabled && entry.answer.trim() ? scoreFaqEntry(entry, q) : 0;
    if (score > 0 && (!best || score > best.score)) best = { entry, score };
  }
  return best && best.score >= 2 ? best.entry : null;
}
