import { prepareDropiError, resolveIncidenceError } from "@/lib/order-dropi-gates";
import type { ActionOrder, OrderAction } from "@/lib/order-actions-specs";
const MOVING = ["confirmado", "en_preparacion", "en_transporte"];
/** Cuándo cada acción está permitida según el estado del pedido. */
export const ACTION_RULES: Record<OrderAction, (order: ActionOrder) => boolean> = {
  confirmar: (o) => o.status === "pendiente_confirmacion", preparar: (o) => o.status === "confirmado" && !prepareDropiError(o),
  despachar: (o) => o.status === "en_preparacion", entregar: (o) => o.status === "en_transporte",
  cobrar: (o) => o.status === "entregado" && !o.collected, quitar_cobro: (o) => o.status === "entregado" && o.collected,
  incidencia: (o) => MOVING.includes(o.status), cancelar: (o) => o.status === "pendiente_confirmacion" || o.status === "incidencia" || MOVING.includes(o.status),
  resolver: (o) => o.status === "incidencia" && !resolveIncidenceError(o), devolver: (o) => o.status === "entregado",
};
