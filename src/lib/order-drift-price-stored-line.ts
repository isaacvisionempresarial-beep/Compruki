import type { StoredSkuLine } from "@/lib/order-drift-types";
import type { StoredOrderInput } from "@/lib/order-drift-price-stored-types";

export function storedSkuLine(order: StoredOrderInput, line: StoredOrderInput["lines"][number]): StoredSkuLine {
  return {
    number: order.number, ...(order.status ? { status: order.status } : {}), ...(order.collected ? { collected: true } : {}), unitPrice: line.unitPrice,
    ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
    ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
    ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
  };
}
