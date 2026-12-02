import type { ActionSpec } from "@/lib/order-actions-specs-types";
import { ORDER_ACTION_SPECS_FLOW } from "@/lib/order-actions-specs-catalog-flow";
import { ORDER_ACTION_SPECS_COLLECT } from "@/lib/order-actions-specs-catalog-collect";
import { ORDER_ACTION_SPECS_REST } from "@/lib/order-actions-specs-catalog-rest";

export const ORDER_ACTION_SPECS: ActionSpec[] = [
  ...ORDER_ACTION_SPECS_FLOW,
  { id: "entregar", label: "Marcar entregado", tone: "primary",
    summary: "Marcó el pedido como entregado. El total guardado no cambió. El recaudo sigue pendiente. No es utilidad realizada. Nadie cobra en el sitio.",
    status: "entregado" },
  ...ORDER_ACTION_SPECS_COLLECT,
  ...ORDER_ACTION_SPECS_REST,
];
