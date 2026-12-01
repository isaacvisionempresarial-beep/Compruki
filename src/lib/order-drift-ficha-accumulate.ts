import type { StoredSkuLine } from "@/lib/order-drift-types";
import { createCostRemember } from "@/lib/order-drift-ficha-accumulate-cost";
import { createFichaLists, rememberLineCosts, type FichaCurrent } from "@/lib/order-drift-ficha-accumulate-lists";

export function accumulateFichaDrift(lines: StoredSkuLine[], current: FichaCurrent) {
  const { priceNumbers, costNumbers, storedPrices, holdLists, ...rest } = createFichaLists();
  const { costBuckets, remember } = createCostRemember();
  for (const line of lines) {
    if (current.price !== null && line.unitPrice !== current.price) {
      if (!priceNumbers.includes(line.number)) priceNumbers.push(line.number);
      storedPrices.add(line.unitPrice);
    }
    const costDiffers = rememberLineCosts(remember, current, line);
    if (costDiffers && !costNumbers.includes(line.number)) costNumbers.push(line.number);
    const hold = line.status ? holdLists[line.status] : undefined;
    if (hold && (priceNumbers.includes(line.number) || costNumbers.includes(line.number)) && !hold.includes(line.number)) hold.push(line.number);
  }
  return { priceNumbers, storedPrices: [...storedPrices], costNumbers, ...rest, costBuckets };
}
