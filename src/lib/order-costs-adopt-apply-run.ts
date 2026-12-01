import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { readyCostGuide } from "@/lib/order-costs-adopt-apply-guide";

export function adoptCatalogCosts(order: { lines: CostLine[] }, guides: CostGuide[]) {
  let filled = false;
  let replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    const guide = guides.find((item) => item.sku === line.sku);
    const ready = readyCostGuide(guide);
    const missingCost = typeof line.unitCost !== "number";
    const missingShipping = typeof line.unitShipping !== "number";
    const missingCommissions = typeof line.unitCommissions !== "number";
    const costDiffers = ready && typeof line.unitCost === "number" && line.unitCost !== guide.cost;
    const shippingDiffers = ready && typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping;
    const commissionsDiffer = ready && typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions;
    const missing = missingCost || missingShipping || missingCommissions;
    const differs = Boolean(costDiffers || shippingDiffers || commissionsDiffer);
    if (!missing && !differs) {
      lines.push(line);
      continue;
    }
    if (!readyCostGuide(guide)) {
      return {
        lines: order.lines,
        mode: "igual" as const,
        error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`,
      };
    }
    if (missing) filled = true;
    if (differs) replaced = true;
    lines.push({
      ...line,
      unitCost: guide.cost,
      unitShipping: guide.shipping,
      unitCommissions: guide.commissions,
    });
  }
  const mode: "igual" | "anotar" | "reemplazar" = replaced ? "reemplazar" : filled ? "anotar" : "igual";
  return { lines, mode, error: null as string | null };
}

export function adoptSkuCosts(order: { lines: CostLine[]; total: number }, sku: string, guide: CostGuide | undefined) {
  const needle = sku.trim().toUpperCase();
  let replaced = false;
  const lines: CostLine[] = [];
  for (const line of order.lines) {
    if (line.sku !== needle) {
      lines.push(line);
      continue;
    }
    if (!readyCostGuide(guide)) {
      const hasStored =
        typeof line.unitCost === "number" || typeof line.unitShipping === "number" || typeof line.unitCommissions === "number";
      if (!hasStored) {
        lines.push(line);
        continue;
      }
      return {
        lines: order.lines,
        total: order.total,
        mode: "igual" as const,
        error: `La ficha de ${line.title} ya no tiene el costo, el envío y las comisiones.`,
      };
    }
    const differs =
      (typeof line.unitCost === "number" && line.unitCost !== guide.cost) ||
      (typeof line.unitShipping === "number" && line.unitShipping !== guide.shipping) ||
      (typeof line.unitCommissions === "number" && line.unitCommissions !== guide.commissions);
    if (!differs) {
      lines.push(line);
      continue;
    }
    replaced = true;
    lines.push({
      ...line,
      unitCost: guide.cost,
      unitShipping: guide.shipping,
      unitCommissions: guide.commissions,
    });
  }
  if (!replaced) return { lines: order.lines, total: order.total, mode: "igual" as const, error: null as string | null };
  return { lines, total: order.total, mode: "reemplazar" as const, error: null as string | null };
}