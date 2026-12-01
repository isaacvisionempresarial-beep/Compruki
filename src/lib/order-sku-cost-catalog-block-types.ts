import type { OrderStatus } from "@/lib/demo-data";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";

export type Product = { sku: string; title: string; price: number; cost: number; shipping: number; commissions: number };
export type Order = {
  number: string; status?: OrderStatus; collected?: boolean;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
};
