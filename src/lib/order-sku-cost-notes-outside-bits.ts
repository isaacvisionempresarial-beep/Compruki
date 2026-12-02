import { type StoredSkuLine } from "@/lib/order-drift";
import { outsideCostBit } from "@/lib/order-sku-cost-notes-outside-bit";
import { outsideCostFields } from "@/lib/order-sku-cost-notes-outside-fields";

/** Frases por cifra que cambiaría en pedidos fuera de la cuenta, y los pedidos tocados. */
export function outsideCostBits(outside: StoredSkuLine[], current: { cost: number; shipping: number; commissions: number }) {
  const bits: string[] = [], touched = new Set<string>();
  for (const field of outsideCostFields(current)) {
    const rows = outside.filter((line) => typeof line[field.key] === "number" && line[field.key] !== field.today);
    if (rows.length === 0) continue;
    for (const row of rows) touched.add(row.number);
    bits.push(outsideCostBit(rows, field));
  }
  return { bits, touched };
}
