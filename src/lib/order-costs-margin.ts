import type { CostGuide, CostLine, CostOrder } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";
import { catalogCostLines } from "@/lib/order-costs-adopt";
import { formatCop } from "@/lib/format";

export function lineMargin(line: CostLine) {
  const cost = line.unitCost;
  const shipping = line.unitShipping;
  const commissions = line.unitCommissions;
  if (typeof cost !== "number" || typeof shipping !== "number" || typeof commissions !== "number") return null;
  return (line.unitPrice - cost - shipping - commissions) * line.quantity;
}

export function orderMargin(order: { lines: CostLine[] }) {
  let sum = 0;
  for (const line of order.lines) {
    const margin = lineMargin(line);
    if (margin === null) return null;
    sum += margin;
  }
  return sum;
}

export function orderRealizedMargin(order: CostOrder) {
  if (order.status !== "entregado" || !order.collected) return null;
  let cost = 0;
  let commissions = 0;
  let estimatedShipping = 0;
  for (const line of order.lines) {
    if (typeof line.unitCost !== "number" || typeof line.unitCommissions !== "number") return null;
    if (typeof order.actualShipping !== "number" && typeof line.unitShipping !== "number") return null;
    cost += line.unitCost * line.quantity;
    commissions += line.unitCommissions * line.quantity;
    if (typeof line.unitShipping === "number") estimatedShipping += line.unitShipping * line.quantity;
  }
  const shipping = typeof order.actualShipping === "number" ? order.actualShipping : estimatedShipping;
  const fees = typeof order.collectionCost === "number" ? order.collectionCost : commissions;
  return order.total - cost - fees - shipping;
}

export function appliedCollectionCost(order: CostOrder) {
  if (typeof order.collectionCost !== "number") return 0;
  return orderRealizedMargin(order) === null ? 0 : order.collectionCost;
}

export function recordedReturnFreight(order: Pick<CostOrder, "status" | "returnFreight">) {
  return order.status === "devuelto" && typeof order.returnFreight === "number" ? order.returnFreight : 0;
}

export function previewMarginsWithCatalogCosts(order: CostOrder, guides: CostGuide[]) {
  const gaps = catalogCostLines(order, guides);
  if (gaps.length === 0 || gaps.some((row) => !row.ready)) return null;
  let gapIndex = 0;
  const lines = order.lines.map((line) => {
    if (!lineNeedsCatalogCost(line)) return line;
    const row = gaps[gapIndex++];
    if (!row || !row.ready) return line;
    return {
      ...line,
      unitCost: typeof line.unitCost === "number" ? line.unitCost : row.cost,
      unitShipping: typeof line.unitShipping === "number" ? line.unitShipping : row.shipping,
      unitCommissions: typeof line.unitCommissions === "number" ? line.unitCommissions : row.commissions,
    };
  });
  const draft = { ...order, lines };
  return {
    estimated: orderMargin(draft),
    realized: orderRealizedMargin(draft),
  };
}

export function previewMarginsWithFreight(
  order: CostOrder,
  draft: {
    actualShipping?: number | null;
    collectionCost?: number | null;
    returnFreight?: number | null;
  },
) {
  const next: CostOrder = { ...order };
  if ("actualShipping" in draft) {
    if (typeof draft.actualShipping === "number") next.actualShipping = draft.actualShipping;
    else delete next.actualShipping;
  }
  if ("collectionCost" in draft) {
    if (typeof draft.collectionCost === "number") next.collectionCost = draft.collectionCost;
    else delete next.collectionCost;
  }
  if ("returnFreight" in draft) {
    if (typeof draft.returnFreight === "number") next.returnFreight = draft.returnFreight;
    else delete next.returnFreight;
  }
  return {
    realized: orderRealizedMargin(next),
    returnFreight: recordedReturnFreight(next),
  };
}

export function costShiftPhrase(before: number | null, after: number) {
  if (before === null) return `hoy no cierra y quedaría en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}