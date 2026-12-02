import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { adoptCatalogLine } from "@/lib/order-costs-adopt-apply-line";

export function adoptCatalogCosts(order: { lines: CostLine[] }, guides: CostGuide[]) {
  let filled = false, replaced = false;
  const lines: CostLine[] = [];
  for (const item of order.lines) {
    const step = adoptCatalogLine(item, guides.find((guide) => guide.sku === item.sku));
    if (step.error) return { lines: order.lines, mode: "igual" as const, error: step.error };
    if (step.filled) filled = true; if (step.replaced) replaced = true; lines.push(step.line);
  }
  const mode: "igual" | "anotar" | "reemplazar" = replaced ? "reemplazar" : filled ? "anotar" : "igual";
  return { lines, mode, error: null as string | null };
}
