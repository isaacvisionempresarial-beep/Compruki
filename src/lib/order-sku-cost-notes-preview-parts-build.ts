import { nameList } from "@/lib/order-sku-cost-groups";
import { appendMarginPreviewParts, type MarginRow } from "@/lib/order-sku-cost-notes-preview-parts-build-margins";
import { appendRealizedPreviewParts } from "@/lib/order-sku-cost-notes-preview-parts-build-realized";
export function buildCostPreviewParts(input: { margins: MarginRow[]; open: string[]; realized: MarginRow[]; realizedOpen: string[]; countedWhere: string; }): string[] {
  const { margins, open, realized, realizedOpen, countedWhere } = input;
  const parts: string[] = [];
  appendMarginPreviewParts(parts, margins, countedWhere);
  if (open.length > 0) { const [who, verb] = open.length === 1 ? [open[0], "cierra"] : [nameList(open), "cierran"]; parts.push(`${who} no ${verb} el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`); }
  appendRealizedPreviewParts(parts, realized, realizedOpen);
  return parts;
}
