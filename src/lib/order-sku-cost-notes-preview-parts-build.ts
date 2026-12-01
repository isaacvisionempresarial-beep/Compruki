import { costShiftPhrase } from "@/lib/order-costs";
import { nameList } from "@/lib/order-sku-cost-groups";
import { shiftList, shiftSum } from "@/lib/order-sku-cost-notes-preview-shift";
import { appendRealizedPreviewParts } from "@/lib/order-sku-cost-notes-preview-parts-build-realized";

type MarginRow = { number: string; before: number | null; after: number };

export function buildCostPreviewParts(input: {
  margins: MarginRow[]; open: string[]; realized: MarginRow[]; realizedOpen: string[]; countedWhere: string;
}): string[] {
  const { margins, open, realized, realizedOpen, countedWhere } = input;
  const parts: string[] = [];
  if (margins.length === 1) {
    parts.push(`Si copias en los que ya cuentan${countedWhere}, el margen estimado de ${margins[0].number} ${costShiftPhrase(margins[0].before, margins[0].after)}. No es dinero cobrado. El total guardado no cambia.`);
  } else if (margins.length > 1) {
    const everyMove = margins.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(margins, true)}.${shiftSum(margins, "Sumados")}` : `queda así: ${shiftList(margins, false)}.`;
    parts.push(`Si copias en los que ya cuentan${countedWhere}, el margen estimado ${listed} No es dinero cobrado. El total guardado no cambia.`);
  }
  if (open.length > 0) {
    const [who, verb] = open.length === 1 ? [open[0], "cierra"] : [nameList(open), "cierran"];
    parts.push(`${who} no ${verb} el margen estimado: otra línea no tiene costo, envío o comisiones. El total guardado no cambia.`);
  }
  appendRealizedPreviewParts(parts, realized, realizedOpen);
  return parts;
}
