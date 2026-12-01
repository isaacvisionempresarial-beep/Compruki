import { prepareDropiError, resolveIncidenceError } from "@/lib/order-dropi-gates";
import type { ActionOrder, OrderAction } from "@/lib/order-actions-specs";

const MOVING = ["confirmado", "en_preparacion", "en_transporte"];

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
      return MOVING.includes(order.status);
    case "cancelar":
      return order.status === "pendiente_confirmacion" || order.status === "incidencia" || MOVING.includes(order.status);
    case "resolver":
      return order.status === "incidencia" && !resolveIncidenceError(order);
    case "devolver":
      return order.status === "entregado";
    default:
      return false;
  }
}
