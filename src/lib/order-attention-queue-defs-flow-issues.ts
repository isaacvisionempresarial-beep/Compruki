import { needsIncidenceReason } from "@/lib/order-flags";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsFlowIssuesResolve } from "@/lib/order-attention-queue-defs-flow-issues-resolve";

export function attentionQueueDefsFlowIssues<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-motivo",
      title: "Falta el motivo de la incidencia",
      hint: "Sin motivo no se resuelve. El cliente ve que se detuvo, sin la causa. El total guardado no cambia.",
      short: "motivo incidencia", cta: "Anotar motivo",
      match: needsIncidenceReason,
      note: () => "Falta el motivo. El cliente no ve la causa. Sin él no se resuelve. El total guardado no cambia.",
    },
    ...attentionQueueDefsFlowIssuesResolve<T>(),
  ];
}
