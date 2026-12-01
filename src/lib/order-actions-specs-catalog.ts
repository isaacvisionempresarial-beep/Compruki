import type { ActionSpec } from "@/lib/order-actions-specs-types";
import { ORDER_ACTION_SPECS_REST } from "@/lib/order-actions-specs-catalog-rest";

export const ORDER_ACTION_SPECS: ActionSpec[] = [
  {
    id: "confirmar",
    label: "Confirmar pedido",
    tone: "primary",
    summary: "Confirmó el pedido. El total guardado no cambió. Nadie cobra en el sitio. Dropi está en pausa: no se envió.",
    status: "confirmado",
  },
  {
    id: "preparar",
    label: "Pasar a preparación",
    tone: "primary",
    summary: "Pasó el pedido a preparación. El total guardado no cambió. Nadie cobra en el sitio.",
    status: "en_preparacion",
  },
  {
    id: "despachar",
    label: "Anotar despacho",
    tone: "primary",
    summary:
      "Anotó el despacho a mano. El total guardado no cambió. Nadie cobra en el sitio. Dropi está en pausa: sin guía automática.",
    status: "en_transporte",
  },
  {
    id: "entregar",
    label: "Marcar entregado",
    tone: "primary",
    summary:
      "Marcó el pedido como entregado. El total guardado no cambió. El recaudo sigue pendiente. No es utilidad realizada. Nadie cobra en el sitio.",
    status: "entregado",
  },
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
  ...ORDER_ACTION_SPECS_REST,
];
