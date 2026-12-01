import { readyToResolve } from "@/lib/order-dropi-gates";
import { needsIncidenceReason, needsReturnReason } from "@/lib/order-flags";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsFlowIssues<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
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
