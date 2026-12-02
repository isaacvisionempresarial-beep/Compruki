import { formatCop } from "@/lib/format";
import { costShiftPhrase } from "@/lib/order-costs";
export function shiftList(rows: Array<{ number: string; before: number | null; after: number }>, bare: boolean) {
  const parts = rows.map((row) => (bare && row.before !== null ? `de ${formatCop(row.before)} a ${formatCop(row.after)} en ${row.number}` : `${costShiftPhrase(row.before, row.after)} en ${row.number}`));
  if (parts.length <= 1) return parts[0] ?? "";
  if (parts.length === 2) return `${parts[0]} y ${parts[1]}`;
  return `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
}
export function shiftSum(rows: Array<{ before: number | null; after: number }>, plural: string) {
  if (rows.some((row) => row.before === null)) return "";
  const [before, after] = [rows.reduce((total, row) => total + (row.before ?? 0), 0), rows.reduce((total, row) => total + row.after, 0)];
  return before === after ? ` ${plural}, siguen en ${formatCop(after)}.` : ` ${plural}, pasan de ${formatCop(before)} a ${formatCop(after)}.`;
}
