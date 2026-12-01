import { formatCop } from "@/lib/format";
import { type StoredSkuLine } from "@/lib/order-drift";
import { nameList } from "@/lib/order-sku-cost-groups";
import { outsideCostFields } from "@/lib/order-sku-cost-notes-outside-fields";

/** Frases por cifra que cambiaría en pedidos fuera de la cuenta, y los pedidos tocados. */
export function outsideCostBits(outside: StoredSkuLine[], current: { cost: number; shipping: number; commissions: number }) {
  const bits: string[] = [];
  const touched = new Set<string>();
  for (const field of outsideCostFields(current)) {
    const rows = outside.filter((line) => typeof line[field.key] === "number" && line[field.key] !== field.today);
    if (rows.length === 0) continue;
    for (const row of rows) touched.add(row.number);
    const storedValues = [...new Set(rows.map((row) => row[field.key] as number))];
    const who = nameList(rows.map((row) => row.number));
    const [verb, move] = rows.length === 1 ? ["guarda", "pasaría"] : ["guardan", "pasarían"];
    const stored = storedValues.length === 1 ? formatCop(storedValues[0]) : "cifras distintas";
    bits.push(`${who} ${verb} ${field.label} en ${stored} y ${move} a ${formatCop(field.today)}`);
  }
  return { bits, touched };
}
