import type { OrderStatus } from "@/lib/demo-data";
import { fichaDrift, fichaDriftNote, storedSkuLines } from "@/lib/order-drift";
import { skuCostGroupNote, skuCostGroups } from "@/lib/order-sku-cost-groups";
import { outsideCostCopyNote, skuCostPreviewNote } from "@/lib/order-sku-cost-notes";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";

type Product = { sku: string; title: string; price: number; cost: number; shipping: number; commissions: number };
type Order = {
  number: string;
  status?: OrderStatus;
  collected?: boolean;
  lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
};

export function catalogDriftBlock(product: Product, orders: Order[]) {
  const figures = { cost: product.cost, shipping: product.shipping, commissions: product.commissions };
  const drift = fichaDrift(storedSkuLines(orders, product.sku), { price: product.price, ...figures });

  const note = fichaDriftNote(drift, product.price);
  if (!note) return [];
  const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
  const plan = skuCostGroupNote(skuCostGroups(storedSkuLines(orders, product.sku), figures));
  const preview = skuCostPreviewNote(orders, product.sku, { sku: product.sku, ...figures });
  const outsideCopy = outsideCostCopyNote(storedSkuLines(orders, product.sku), figures);

  return [
    product.title + " (" + product.sku + ")",
    note,
    ...(plan ? [plan] : []),
    ...(preview ? [preview] : []),
    ...(outsideCopy ? [outsideCopy] : []),
    numbers.length > 0 ? "Pedidos: " + numbers.join(", ") + "." : "",
  ];
}
