import { skuCostScope } from "@/lib/order-costs";
import { fichaDrift, type StoredSkuLine } from "@/lib/order-drift";

export { nameList, skuCostGroupNote } from "@/lib/order-sku-cost-group-note";

export function skuCostGroups(lines: StoredSkuLine[], current: { cost: number; shipping: number; commissions: number }) {
  const drift = fichaDrift(lines, { price: null, ...current });
  const [counted, outside, collected]: string[][] = [[], [], []];
  for (const number of drift.costNumbers) {
    const line = lines.find((item) => item.number === number);
    const scope = skuCostScope(line?.status);
    if (scope === "fuera") outside.push(number);
    else if (scope === "cuentan") counted.push(number);
    if (line?.status === "entregado" && line.collected) collected.push(number);
  }
  return { counted, outside, collected };
}
