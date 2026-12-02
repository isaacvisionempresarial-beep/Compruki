import { formatCop } from "@/lib/format";
import { type StoredSkuLine } from "@/lib/order-drift";
import { nameList } from "@/lib/order-sku-cost-groups";
import type { OutsideCostField } from "@/lib/order-sku-cost-notes-outside-fields";

/** Frase de una cifra que cambiaría en los pedidos fuera de la cuenta. */
export function outsideCostBit(rows: StoredSkuLine[], field: OutsideCostField) {
  const storedValues = [...new Set(rows.map((row) => row[field.key] as number))];
  const [verb, move] = rows.length === 1 ? ["guarda", "pasaría"] : ["guardan", "pasarían"];
  const stored = storedValues.length === 1 ? formatCop(storedValues[0]) : "cifras distintas";
  return `${nameList(rows.map((row) => row.number))} ${verb} ${field.label} en ${stored} y ${move} a ${formatCop(field.today)}`;
}
