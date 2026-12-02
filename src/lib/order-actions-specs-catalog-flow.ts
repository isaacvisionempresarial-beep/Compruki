import type { ActionSpec } from "@/lib/order-actions-specs-types";

export const ORDER_ACTION_SPECS_FLOW: ActionSpec[] = [
  { id: "confirmar", label: "Confirmar pedido", tone: "primary",
    summary: "Confirmó el pedido. El total guardado no cambió. Nadie cobra en el sitio. Dropi está en pausa: no se envió.",
    status: "confirmado" },
  { id: "preparar", label: "Pasar a preparación", tone: "primary",
    summary: "Pasó el pedido a preparación. El total guardado no cambió. Nadie cobra en el sitio.",
    status: "en_preparacion" },
  { id: "despachar", label: "Anotar despacho", tone: "primary",
    summary: "Anotó el despacho a mano. El total guardado no cambió. Nadie cobra en el sitio. Dropi está en pausa: sin guía automática.",
    status: "en_transporte" },
];
