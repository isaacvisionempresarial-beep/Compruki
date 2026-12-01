import type { CostLine } from "@/lib/order-costs-types";
import { formatCop } from "@/lib/format";

function joinSpanish(items: string[]) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} y ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

function sentenceCase(value: string) {
  return value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;
}

export function catalogCostMix(before: CostLine[], after: CostLine[]) {
  const gaps: string[] = [];
  const swaps: string[] = [];
  const count = Math.min(before.length, after.length);
  for (let index = 0; index < count; index += 1) {
    const was = before[index];
    const now = after[index];
    const missing: Array<{ label: string; amount: number }> = [];
    const changed: Array<{ label: string; stored: number; current: number }> = [];
    const fields: Array<[string, number | undefined, number | undefined]> = [
      ["el costo", was.unitCost, now.unitCost],
      ["el envío estimado", was.unitShipping, now.unitShipping],
      ["las comisiones estimadas", was.unitCommissions, now.unitCommissions],
    ];
    for (const [label, previous, next] of fields) {
      if (typeof next !== "number") continue;
      if (typeof previous !== "number") missing.push({ label, amount: next });
      else if (previous !== next) changed.push({ label, stored: previous, current: next });
    }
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
