/** Catálogo de acciones del panel y tipos asociados. */
import type { OrderStatus } from "@/lib/demo-data";

export type OrderAction =
  | "confirmar"
  | "preparar"
  | "despachar"
  | "entregar"
  | "cobrar"
  | "quitar_cobro"
  | "incidencia"
  | "cancelar"
  | "resolver"
  | "devolver";

export type ActionSpec = {
  id: OrderAction;
  label: string;
  tone: "primary" | "quiet" | "danger";
  summary: string;
  status?: OrderStatus;
  collected?: boolean;
};

export type ActionOrder = {
  status: OrderStatus;
  collected: boolean;
  providerRef?: string;
  customerReason?: string;
};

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
  {
    id: "incidencia",
    label: "Marcar incidencia",
    tone: "danger",
    summary: "Marcó una incidencia y dejó un motivo para el cliente. Deja de sumar como venta confirmada.",
    status: "incidencia",
    collected: false,
  },
  {
    id: "cancelar",
    label: "Cancelar pedido",
    tone: "danger",
    summary: "Canceló el pedido y dejó un motivo para el cliente. Deja de sumar en las ventas.",
    status: "cancelado",
    collected: false,
  },
  {
    id: "resolver",
    label: "Resolver incidencia",
    tone: "primary",
    summary: "Resolvió la incidencia y lo dejó confirmado. El total guardado no cambió. Nadie cobra en el sitio.",
    status: "confirmado",
  },
  {
    id: "devolver",
    label: "Registrar devolución",
    tone: "danger",
    summary:
      "Registró la devolución y dejó un motivo para el cliente. Deja de contar como venta entregada y como utilidad realizada.",
    status: "devuelto",
    collected: false,
  },
];