import { listOrders } from "@/server/order-store";
import type { OrderFinancials } from "@/server/agent-tools-margin-types";

/** AG-04 · get_order_financials — estimado a partir de líneas con costo. */
export async function getOrderFinancials(): Promise<OrderFinancials> {
  const orders = await listOrders();
  let lineCount = 0;
  let revenue = 0;
  let estimatedCost = 0;
  let estimatedShipping = 0;
  let estimatedCommissions = 0;
  let missingCostLines = 0;

  for (const order of orders) {
    for (const line of order.lines) {
      lineCount += 1;
      revenue += line.unitPrice * line.quantity;
      if (typeof line.unitCost === "number") {
        estimatedCost += line.unitCost * line.quantity;
        estimatedShipping += (line.unitShipping ?? 0) * line.quantity;
        estimatedCommissions += (line.unitCommissions ?? 0) * line.quantity;
      } else {
        missingCostLines += 1;
      }
    }
  }

  const estimatedMargin = revenue - estimatedCost - estimatedShipping - estimatedCommissions;
  return {
    orderCount: orders.length,
    lineCount,
    revenue,
    estimatedCost,
    estimatedShipping,
    estimatedCommissions,
    estimatedMargin,
    missingCostLines,
  };
}
