import type { OrderStatus } from "@/lib/demo-data";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";

export type CostPreviewOrder = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  total?: number;
  actualShipping?: number;
  collectionCost?: number;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions"> & Partial<Pick<SkuCostLine, "quantity" | "title">>>;
};
