import { formatCop } from "@/lib/format";
export function costShiftPhrase(before: number | null, after: number) {
  if (before === null) return `hoy no cierra y quedaría en ${formatCop(after)}`;
  if (before === after) return `sigue en ${formatCop(after)}`;
  return `pasa de ${formatCop(before)} a ${formatCop(after)}`;
}
