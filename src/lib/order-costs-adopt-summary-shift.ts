import { formatCop } from "@/lib/format";

export function costShiftSaved(before: number | null, after: number) {
  if (before === null) return `no cerraba y queda en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}
