import type { ActionSpec } from "@/lib/order-actions-specs-types";

export const ORDER_ACTION_SPECS_REST: ActionSpec[] = [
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
