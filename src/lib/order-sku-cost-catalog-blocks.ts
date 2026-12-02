import type { OrderStatus } from "@/lib/demo-data";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";
import { catalogDriftBlock } from "@/lib/order-sku-cost-catalog-block";

type Product = { sku: string; title: string; price: number; cost: number; shipping: number; commissions: number };
type Order = {
  number: string; status?: OrderStatus; collected?: boolean;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>; };

export function catalogDriftBlocks(products: Product[], orders: Order[]) {
  return products.flatMap((product) => catalogDriftBlock(product, orders)); }
