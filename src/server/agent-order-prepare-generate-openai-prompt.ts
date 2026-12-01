import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { readyToPrepare, type StoreOrder } from "@/lib/store-order";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";

export const ORDER_PREPARE_SYSTEM = [
  "Eres AG-06 Gestor de Pedidos de COMPRUKI (panel dueño, Colombia).",
  "Devuelve SOLO JSON: {checklist:string[], blockers:string[]}.",
  "checklist: 2 a 5 pasos internos para preparar el envío/sync a mano.",
  "blockers: 0 a 4 bloqueos reales según los datos; vacío si no hay.",
  "No inventes números de guía ni digas que enviaste al proveedor.",
  "Español colombiano. No menciones Dropi ni OpenAI por nombre.",
  "Generar el paquete no cambia el estado ni crea el pedido afuera.",
].join(" ");

export function orderPrepareUserPayload(order: StoreOrder, template: OrderPreparePack) {
  return {
    number: order.number,
    status: order.status,
    statusLabel: STATUS_LABEL[order.status],
    totalLabel: formatCop(order.total),
    hasProviderRef: Boolean(order.providerRef?.trim()),
    city: order.city,
    department: order.department ?? null,
    lineCount: order.lines.length,
    localBlockers: template.blockers,
    readyToPrepare: readyToPrepare(order),
  };
}
