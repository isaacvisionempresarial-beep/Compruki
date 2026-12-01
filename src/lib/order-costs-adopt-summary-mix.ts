import type { CostLine } from "@/lib/order-costs-types";
import { formatCop } from "@/lib/format";
import { joinSpanish, sentenceCase } from "@/lib/order-costs-adopt-summary-text";
import { costFieldDiff } from "@/lib/order-costs-adopt-summary-mix-fields";

export function catalogCostMix(before: CostLine[], after: CostLine[]) {
  const gaps: string[] = [];
  const swaps: string[] = [];
  const count = Math.min(before.length, after.length);
  for (let index = 0; index < count; index += 1) {
    const was = before[index];
    const { missing, changed } = costFieldDiff(was, after[index]);
    if (missing.length === 1) gaps.push(`Falta ${missing[0].label} de ${was.title}, hoy en ${formatCop(missing[0].amount)}.`);
    else if (missing.length > 1) {
      gaps.push(
        `Faltan ${joinSpanish(missing.map((item) => item.label))} de ${was.title}, hoy en ${joinSpanish(missing.map((item) => formatCop(item.amount)))}.`,
      );
    }
    if (changed.length === 1) {
      swaps.push(
        `${sentenceCase(changed[0].label)} de ${was.title} pasaría de ${formatCop(changed[0].stored)} a ${formatCop(changed[0].current)}.`,
      );
    } else if (changed.length > 1) {
      const [first, ...rest] = changed;
      swaps.push(
        `${sentenceCase(first.label)} de ${was.title} pasaría de ${formatCop(first.stored)} a ${formatCop(first.current)} y ${joinSpanish(rest.map((item) => `${item.label} de ${formatCop(item.stored)} a ${formatCop(item.current)}`))}.`,
      );
    }
  }
  return { filled: gaps.length > 0, replaced: swaps.length > 0, detail: [...gaps, ...swaps].join(" ") };
}
