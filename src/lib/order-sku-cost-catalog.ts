import type { OrderStatus } from "@/lib/demo-data";
import { fichaDrift, fichaDriftNote, storedSkuLines } from "@/lib/order-drift";
import { skuCostGroupNote, skuCostGroups } from "@/lib/order-sku-cost-groups";
import { outsideCostCopyNote, skuCostPreviewNote } from "@/lib/order-sku-cost-notes";
import type { SkuCostLine } from "@/lib/order-sku-cost-types";

export function catalogDriftText(
  products: Array<{ sku: string; title: string; price: number; cost: number; shipping: number; commissions: number }>,
  orders: Array<{
    number: string;
    status?: OrderStatus;
    collected?: boolean;
    lines: Array<Pick<SkuCostLine, "sku" | "unitPrice" | "unitCost" | "unitShipping" | "unitCommissions">>;
  }>,
) {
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
  if (blocks.length === 0) return "";
  return [
    "Fichas con otro precio o costo guardado",
    "Copiar este texto no cobra, no reescribe los pedidos y no cambia el total guardado. Si el costo guardado es otro, la ficha tiene un botón para los que ya cuentan y otro para los que siguen fuera. Esta lista no lo guarda. Si aparece un margen, es el que quedaría en los que ya cuentan. El precio del pedido no cambia.",
    "Un pedido pendiente o cancelado no entra al margen ni a la utilidad. En incidencia no suma como venta confirmada. Devuelto, el total guardado no entra a la utilidad.",
    "",
    ...blocks,
    "",
    "Guardar la ficha no reescribe lo guardado. No es dinero cobrado.",
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}