import type { OrderStatus } from "@/lib/demo-data";
import type { CostGuide, CostLine } from "@/lib/order-costs-types";
import { lineNeedsCatalogCost } from "@/lib/order-costs-types";

export function needsCatalogCost(order: {
  lines: Array<Pick<CostLine, "unitCost" | "unitShipping" | "unitCommissions"> & { title?: string }>;
}) {
  return order.lines.some(lineNeedsCatalogCost);
}

export function collectedWithoutCost(order: {
  status: OrderStatus;
  collected: boolean;
  lines: CostLine[];
}) {
  return order.status === "entregado" && order.collected && needsCatalogCost(order);
}

export function readyCostGuide(guide: CostGuide | undefined): guide is CostGuide {
  return Boolean(
    guide &&
      Number.isInteger(guide.cost) &&
      guide.cost >= 0 &&
      Number.isInteger(guide.shipping) &&
      guide.shipping >= 0 &&
      Number.isInteger(guide.commissions) &&
      guide.commissions >= 0,
  );
}

export function catalogCostLines(order: { lines: CostLine[] }, guides: CostGuide[]) {
  return order.lines.filter(lineNeedsCatalogCost).map((line) => {
    const guide = guides.find((item) => item.sku === line.sku);
    if (!readyCostGuide(guide)) return { title: line.title, sku: line.sku, ready: false as const };
    return {
      title: line.title,
      sku: line.sku,
      ready: true as const,
      cost: guide.cost,
      shipping: guide.shipping,
      commissions: guide.commissions,
    };
  });
}