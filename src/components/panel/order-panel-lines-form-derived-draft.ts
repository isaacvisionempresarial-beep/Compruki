import type { LinesFormLine } from "@/components/panel/order-panel-lines-form-line";

export function linesFormDraftLines(lines: LinesFormLine[], previewFinite: boolean) {
  if (!previewFinite) return null;
  return lines.map((line) => ({
    sku: line.sku,
    title: line.title,
    unitPrice: line.unitPrice,
    quantity: Number(line.quantity),
    variant: line.variant,
    ...(line.sizeKind ? { sizeKind: line.sizeKind } : {}),
    ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
    ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
    ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
  }));
}