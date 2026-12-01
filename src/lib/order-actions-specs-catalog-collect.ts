import type { ActionSpec } from "@/lib/order-actions-specs-types";

export const ORDER_ACTION_SPECS_COLLECT: ActionSpec[] = [
  {
    id: "cobrar",
    label: "Marcar cobrado",
    tone: "primary",
    summary: "Marcó el recaudo contra entrega. El total guardado no cambió. No es dinero cobrado.",
    collected: true,
  },
  {
    id: "quitar_cobro",
    label: "Quitar el cobro",
    tone: "quiet",
    summary: "Quitó el recaudo contra entrega. El total guardado no cambió. No es dinero cobrado.",
    collected: false,
  },
];
