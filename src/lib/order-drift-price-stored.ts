import type { OrderStatus } from "@/lib/demo-data";
import type { DriftLine, StoredSkuLine } from "@/lib/order-drift-types";

export function storedSkuLines(
  orders: Array<{
    number: string;
    status?: OrderStatus;
    collected?: boolean;
    lines: Array<Pick<DriftLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
  }>,
  sku: string,
): StoredSkuLine[] {
  const needle = sku.trim().toUpperCase();
  if (!needle) return [];
  const lines: StoredSkuLine[] = [];
  for (const order of orders) {
    for (const line of order.lines) {
      if (line.sku !== needle) continue;
      lines.push({
        number: order.number,
        ...(order.status ? { status: order.status } : {}),
        ...(order.collected ? { collected: true } : {}),
        unitPrice: line.unitPrice,
        ...(typeof line.unitCost === "number" ? { unitCost: line.unitCost } : {}),
        ...(typeof line.unitShipping === "number" ? { unitShipping: line.unitShipping } : {}),
        ...(typeof line.unitCommissions === "number" ? { unitCommissions: line.unitCommissions } : {}),
      });
    }
  }
  return lines;
}
