import type { OrderStatus } from "@/lib/demo-data";
import { lineNeedsCatalogCost, type CostLine } from "@/lib/order-costs-types";

export function needsCatalogCost(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions"> & { title?: string }>;
}) {
  return order.lines.some(lineNeedsCatalogCost);
}

export function collectedWithoutCost(order: { status: OrderStatus; collected: boolean; lines: CostLine[] }) {
  return order.status === "entregado" && order.collected && needsCatalogCost(order);
}
