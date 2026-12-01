import {
  costQueueWarning,
  needsCatalogCost,
  orderCostCopyNote,
  type CostGuide,
} from "@/lib/order-costs";
import { costDrift, costDriftNote } from "@/lib/order-drift";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsMoneyCost<T extends AttentionOrder>(
  canManageOrderMoney: boolean,
  costGuides: CostGuide[],
): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-costo",
      title: "Sin costo en el pedido",
      hint: canManageOrderMoney
        ? "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia la reemplaza. Si ya está cobrado, falta para la utilidad realizada. Copiarlas no cambia el total guardado."
        : "Sin costo, envío o comisiones de la ficha. Si otra cifra ya no coincide, la misma copia del propietario la reemplaza. El total guardado no cambia.",
      short: "costo",
      cta: canManageOrderMoney ? "Copiar costo" : "Ver pedido",
      match: needsCatalogCost,
      note: (order) => {
        const warning = canManageOrderMoney
          ? costQueueWarning(order)
          : "Falta el costo en el pedido. Lo copia el propietario. El total guardado no cambia.";
        const fill = orderCostCopyNote(order, costGuides);
        return fill ? `${warning} ${fill}` : warning;
      },
    },
    {
      id: "cola-costo-hoy",
      title: "La ficha de hoy tiene otro costo",
      hint: canManageOrderMoney
        ? "El pedido conserva el costo guardado. El botón del pedido copia las cifras de hoy. No cambia el precio ni el total guardado."
        : "El pedido conserva el costo guardado. Lo copia el propietario. No cambia el precio ni el total guardado.",
      short: "costo de hoy",
      cta: canManageOrderMoney ? "Usar las cifras de hoy" : "Ver pedido",
      match: (order) => costDrift(order, costGuides).length > 0,
      note: (order) => {
        const detail = [costDriftNote(costDrift(order, costGuides)), orderCostCopyNote(order, costGuides)].filter(Boolean).join(" ");
        return canManageOrderMoney
          ? `${detail} El botón del pedido copia esas cifras. Esta lista no las guarda.`
          : `${detail} Lo copia el propietario.`;
      },
    },
  ];
}