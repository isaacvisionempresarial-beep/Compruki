/** Aplicar y listar transiciones de estado del pedido (panel). */
import { prepareDropiError, resolveIncidenceError } from "@/lib/order-dropi-gates";
import {
  ORDER_ACTION_SPECS,
  type ActionOrder,
  type ActionSpec,
  type OrderAction,
} from "@/lib/order-actions-specs";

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
  return ORDER_ACTION_SPECS.filter((action) => {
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
  const spec = ORDER_ACTION_SPECS.find((item) => item.id === action);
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