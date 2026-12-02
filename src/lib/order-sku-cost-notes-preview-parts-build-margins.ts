import { costShiftPhrase } from "@/lib/order-costs";
import { shiftList, shiftSum } from "@/lib/order-sku-cost-notes-preview-shift";
export type MarginRow = { number: string; before: number | null; after: number };
export function appendMarginPreviewParts(parts: string[], margins: MarginRow[], countedWhere: string) {
  if (margins.length === 1) {
    parts.push(`Si copias en los que ya cuentan${countedWhere}, el margen estimado de ${margins[0].number} ${costShiftPhrase(margins[0].before, margins[0].after)}. No es dinero cobrado. El total guardado no cambia.`);
  } else if (margins.length > 1) {
    const everyMove = margins.every((row) => row.before !== null && row.before !== row.after);
    const listed = everyMove ? `pasa ${shiftList(margins, true)}.${shiftSum(margins, "Sumados")}` : `queda así: ${shiftList(margins, false)}.`;
    parts.push(`Si copias en los que ya cuentan${countedWhere}, el margen estimado ${listed} No es dinero cobrado. El total guardado no cambia.`);
  }
}
