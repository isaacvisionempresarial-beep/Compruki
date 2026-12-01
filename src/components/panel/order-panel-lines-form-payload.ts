import type { useOrderPanelLinesFormSync } from "@/components/panel/order-panel-lines-form-sync";

type Lines = ReturnType<typeof useOrderPanelLinesFormSync>["lines"];

export function linesFormHiddenPayload(lines: Lines) {
  return JSON.stringify(
    lines.map((line) => ({
      sku: line.sku,
      variant: line.sourceVariant,
      nextVariant: line.variant ?? "",
      quantity: Number(line.quantity),
    })),
  );
}
