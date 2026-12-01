import { prepareDropiError, resolveIncidenceError } from "@/lib/order-dropi-gates";
import type { ActionOrder, OrderAction } from "@/lib/order-actions-specs";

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
