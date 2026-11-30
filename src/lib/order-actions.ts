/** Transiciones de estado del pedido (panel). */
import type { OrderStatus } from "@/lib/demo-data";
import { prepareDropiError, resolveIncidenceError } from "@/lib/order-dropi-gates";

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

type ActionSpec = {
  id: OrderAction;
  label: string;
  tone: "primary" | "quiet" | "danger";
  summary: string;
  status?: OrderStatus;
  collected?: boolean;
};

type ActionOrder = {
  status: OrderStatus;
  collected: boolean;
  providerRef?: string;
  customerReason?: string;
};

const ACTIONS: ActionSpec[] = [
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

export function actionAllowed(order: ActionOrder, action: OrderAction) {
  switch (action) {
    case "confirmar":
      return order.status === "pendiente_confirmacion";
    case "preparar":
      return order.status === "confirmado" && !prepareDropiError(order);
    case "despachar":
      return order.status === "en_preparacion";
    case "entregar":
      return order.status === "en_transporte";
    case "cobrar":
      return order.status === "entregado" && !order.collected;
    case "quitar_cobro":
      return order.status === "entregado" && order.collected;
    case "incidencia":
      return order.status === "confirmado" || order.status === "en_preparacion" || order.status === "en_transporte";
    case "cancelar":
      return (
        order.status === "pendiente_confirmacion" ||
        order.status === "confirmado" ||
        order.status === "en_preparacion" ||
        order.status === "en_transporte" ||
        order.status === "incidencia"
      );
    case "resolver":
      return order.status === "incidencia" && !resolveIncidenceError(order);
    case "devolver":
      return order.status === "entregado";
    default:
      return false;
  }
}

export function listOrderActions(
  order: ActionOrder,
  opts?: { blockConfirm?: boolean },
): Array<{ id: OrderAction; label: string; tone: ActionSpec["tone"] }> {
  return ACTIONS.filter((action) => {
    if (action.id === "confirmar" && opts?.blockConfirm) return false;
    return actionAllowed(order, action.id);
  }).map((action) => ({
    id: action.id,
    label: action.label,
    tone: action.tone,
  }));
}

export function applyOrderAction<T extends ActionOrder>(
  order: T,
  action: OrderAction,
):
  | { error: string; order: null; summary?: undefined }
  | { error: null; order: T; summary: string } {
  const spec = ACTIONS.find((item) => item.id === action);
  if (!spec || !actionAllowed(order, action)) {
    return { error: "Esa acción no corresponde al estado del pedido.", order: null };
  }
  return {
    error: null,
    order: {
      ...order,
      status: spec.status ?? order.status,
      collected: spec.collected ?? order.collected,
    },
    summary: spec.summary,
  };
}

export function needsCustomerReason(action: OrderAction) {
  return action === "cancelar" || action === "incidencia" || action === "devolver";
}

export function ownerOnlyOrderIntent(action: string) {
  return action === "cobrar" || action === "quitar_cobro";
}
