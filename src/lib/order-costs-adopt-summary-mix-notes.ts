import { formatCop } from "@/lib/format";
import { joinSpanish, sentenceCase } from "@/lib/order-costs-adopt-summary-text";
import type { costFieldDiff } from "@/lib/order-costs-adopt-summary-mix-fields";

type Diff = ReturnType<typeof costFieldDiff>;

export function gapNote(title: string, missing: Diff["missing"]) {
  if (missing.length === 0) return null;
  if (missing.length === 1) return `Falta ${missing[0].label} de ${title}, hoy en ${formatCop(missing[0].amount)}.`;
  return `Faltan ${joinSpanish(missing.map((item) => item.label))} de ${title}, hoy en ${joinSpanish(missing.map((item) => formatCop(item.amount)))}.`;
}

export function swapNote(title: string, changed: Diff["changed"]) {
  if (changed.length === 0) return null;
  const [first, ...rest] = changed;
  const lead = `${sentenceCase(first.label)} de ${title} pasaría de ${formatCop(first.stored)} a ${formatCop(first.current)}`;
  if (rest.length === 0) return `${lead}.`;
  return `${lead} y ${joinSpanish(rest.map((item) => `${item.label} de ${formatCop(item.stored)} a ${formatCop(item.current)}`))}.`;
}
