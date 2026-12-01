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

export function catalogDriftBlocks(products: Product[], orders: Order[]) {
  const blocks: string[] = [];
  for (const product of products) {
    const drift = fichaDrift(storedSkuLines(orders, product.sku), {
      price: product.price,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const note = fichaDriftNote(drift, product.price);
    if (!note) continue;
    const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
    const plan = skuCostGroupNote(
      skuCostGroups(storedSkuLines(orders, product.sku), {
        cost: product.cost,
        shipping: product.shipping,
        commissions: product.commissions,
      }),
    );
    const preview = skuCostPreviewNote(orders, product.sku, {
      sku: product.sku,
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    const outsideCopy = outsideCostCopyNote(storedSkuLines(orders, product.sku), {
      cost: product.cost,
      shipping: product.shipping,
      commissions: product.commissions,
    });
    blocks.push(
      product.title + " (" + product.sku + ")",
      note,
      ...(plan ? [plan] : []),
      ...(preview ? [preview] : []),
      ...(outsideCopy ? [outsideCopy] : []),
      numbers.length > 0 ? "Pedidos: " + numbers.join(", ") + "." : "",
    );
  }
  return blocks;
}
