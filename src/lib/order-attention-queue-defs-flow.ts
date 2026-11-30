import {
  awaitsDropiNumber,
  dispatchQueueNote,
  prepareQueueNote,
  readyToDeliver,
  readyToDispatch,
  readyToPrepare,
  readyToResolve,
} from "@/lib/order-dropi-gates";
import { needsIncidenceReason, needsReturnReason } from "@/lib/order-flags";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsFlow<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-preparacion",
      title: "Listos para preparación",
      hint: "Confirmados con número de Dropi anotado. Abre el paquete AG-06 o pásalos a preparación a mano. No los envía. El total guardado no cambia.",
      short: "preparación",
      cta: "Preparar paquete",
      match: readyToPrepare,
      note: (order) => prepareQueueNote(order),
    },
    {
      id: "cola-despacho",
      title: "Por anotar despacho",
      hint: "Pedidos en preparación. El despacho se anota a mano. El total guardado no cambia.",
      short: "despacho",
      cta: "Anotar despacho",
      match: readyToDispatch,
      note: (order) => dispatchQueueNote(order),
    },
    {
      id: "cola-entrega",
      title: "Por marcar entregado",
      hint: "Están en transporte. Marcarlos no cobra y el recaudo sigue pendiente. El total guardado no cambia.",
      short: "entregado",
      cta: "Marcar entregado",
      match: readyToDeliver,
      note: () =>
        "Está en transporte. Marcarlo como entregado no cobra. El recaudo sigue pendiente. El total guardado no cambia.",
    },
    {
      id: "cola-numero-dropi",
      title: "Falta el número de Dropi",
      hint: "En un confirmado, sin número no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: awaitsDropiNumber,
      note: (order) =>
        order.status === "confirmado"
          ? "Sin el número de Dropi no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia."
          : "Falta el número de Dropi. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
    },
    {
      id: "cola-motivo",
      title: "Falta el motivo de la incidencia",
      hint: "Sin motivo no se resuelve. El cliente ve que se detuvo, sin la causa. El total guardado no cambia.",
      short: "motivo incidencia",
      cta: "Anotar motivo",
      match: needsIncidenceReason,
      note: () => "Falta el motivo. El cliente no ve la causa. Sin él no se resuelve. El total guardado no cambia.",
    },
    {
      id: "cola-resolver",
      title: "Lista para resolver la incidencia",
      hint: "Ya tiene motivo. Resolverla la deja confirmada. No la envía a Dropi. El total guardado no cambia.",
      short: "resolver",
      cta: "Resolver",
      match: readyToResolve,
      note: () => "Ya tiene motivo. Resolverla la deja confirmada. No la envía a Dropi. El total guardado no cambia.",
    },
    {
      id: "cola-devolucion",
      title: "Falta el motivo de la devolución",
      hint: "El cliente ve la devolución sin la causa. Anotarla no cambia el estado. El total guardado no cambia.",
      short: "motivo devolución",
      cta: "Anotar motivo",
      match: needsReturnReason,
      note: () => "Falta el motivo. El cliente no ve la causa. El total guardado no cambia.",
    },
  ];
}