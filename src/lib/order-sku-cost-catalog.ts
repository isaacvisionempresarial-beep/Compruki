import type { OrderStatus } from "@/lib/demo-data";
import { catalogDriftBlocks } from "@/lib/order-sku-cost-catalog-blocks";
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
  const blocks = catalogDriftBlocks(products, orders);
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
