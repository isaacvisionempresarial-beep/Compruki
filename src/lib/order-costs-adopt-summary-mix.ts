import type { CostLine } from "@/lib/order-costs-types";
import { gapNote, swapNote } from "@/lib/order-costs-adopt-summary-mix-notes";
import { costFieldDiff } from "@/lib/order-costs-adopt-summary-mix-fields";

export function catalogCostMix(before: CostLine[], after: CostLine[]) {
  const gaps: string[] = [];
  const swaps: string[] = [];
  const count = Math.min(before.length, after.length);
  for (let index = 0; index < count; index += 1) {
    const was = before[index];
    const { missing, changed } = costFieldDiff(was, after[index]);
    const gap = gapNote(was.title, missing);
    const swap = swapNote(was.title, changed);
    if (gap) gaps.push(gap);
    if (swap) swaps.push(swap);
  }
  return { filled: gaps.length > 0, replaced: swaps.length > 0, detail: [...gaps, ...swaps].join(" ") };
}
