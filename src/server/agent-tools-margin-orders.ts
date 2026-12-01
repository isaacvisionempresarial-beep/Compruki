import { listOrders } from "@/server/order-store";
import type { OrderFinancials } from "@/server/agent-tools-margin-types";

/** AG-04 · get_order_financials — estimado a partir de líneas con costo. */
export async function getOrderFinancials(): Promise<OrderFinancials> {
  const orders = await listOrders();
  let lineCount = 0, revenue = 0, estimatedCost = 0, estimatedShipping = 0, estimatedCommissions = 0, missingCostLines = 0;
  for (const order of orders) for (const line of order.lines) {
    const qty = line.quantity;
    lineCount += 1; revenue += line.unitPrice * qty;
    if (typeof line.unitCost === "number") {
      estimatedCost += line.unitCost * qty; estimatedShipping += (line.unitShipping ?? 0) * qty; estimatedCommissions += (line.unitCommissions ?? 0) * qty;
    } else missingCostLines += 1;
  }
  const estimatedMargin = revenue - estimatedCost - estimatedShipping - estimatedCommissions;
  return {
    orderCount: orders.length, lineCount, revenue, estimatedCost,
    estimatedShipping, estimatedCommissions, estimatedMargin, missingCostLines,
  };
}
