import {
  costQueueWarning,
  needsCatalogCost,
  orderCostCopyNote,
  type CostGuide,
} from "@/lib/order-costs";
import { costDrift, costDriftNote } from "@/lib/order-drift";
import {
  needsCustomerNotice,
  needsReturnFreight,
} from "@/lib/order-flags";
import { readyToCollect, needsLateDropiNumber } from "@/lib/order-dropi-gates";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
export function attentionQueueDefsMoney<T extends AttentionOrder>(
  canManageOrderMoney: boolean,
  costGuides: CostGuide[] = [],
): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-cobro",
      title: "Falta anotar el recaudo",
      hint: canManageOrderMoney
        ? "Entregados sin la marca de cobro. Marcarla no es un cobro de este sitio. El total guardado no cambia."
        : "Entregados sin la marca de cobro. La marca la guarda el propietario. El total guardado no cambia.",
      short: "recaudo",
      cta: canManageOrderMoney ? "Marcar cobrado" : "Ver pedido",
      match: readyToCollect,
      note: () =>
        canManageOrderMoney
          ? "Está entregado y el recaudo no está anotado. Marcarlo no es un cobro de este sitio. El total guardado no cambia."
          : "Está entregado y el recaudo no está anotado. Lo marca el propietario. El total guardado no cambia.",
    },
    {
      id: "cola-flete-devolucion",
      title: "Falta anotar el flete de la devolución",
      hint: canManageOrderMoney
        ? "Vacío no resta. Si no hubo flete, anota 0; si lo hubo, anótalo. El total guardado no cambia."
        : "Vacío no resta. Lo anota el propietario. El total guardado no cambia.",
      short: "flete devolución",
      cta: canManageOrderMoney ? "Anotar flete" : "Ver pedido",
      match: needsReturnFreight,
      note: () =>
        canManageOrderMoney
          ? "El flete no está anotado. Vacío no resta. El total guardado no cambia."
          : "El flete no está anotado. Lo anota el propietario. El total guardado no cambia.",
    },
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
    {
      id: "cola-aviso",
      title: "Falta avisarle al cliente",
      hint: "El estado ya cambió y todavía no marcaste que le avisaste. Esa marca no envía el mensaje. El total guardado no cambia.",
      short: "aviso al cliente",
      cta: "Marcar aviso",
      match: needsCustomerNotice,
      note: () => "Falta avisarle. El mensaje está en la ficha. El total guardado no cambia.",
    },
    {
      id: "cola-numero-cerrado",
      title: "Falta el número en un pedido ya cerrado",
      hint: "Incidencia, entregado o devuelto. Anotarlo no resuelve, no crea otro pedido y no lo envía. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: needsLateDropiNumber,
      note: () => "Falta el número de Dropi. Anotarlo no crea otro pedido ni lo envía. El total guardado no cambia.",
    },
  ];
}