import { orderDetailSectionHref, syncFocusHref } from "@/lib/order-nav-sections";
import { SECTION_BY_QUEUE } from "@/lib/order-nav-attention-sections";

/** Colas de «Por atender» cuyo siguiente paso es anotar el número en Sincronización. */
export function attentionQueueOpensSync(queueId: string) {
  return queueId === "cola-numero-dropi" || queueId === "cola-numero-cerrado";
}

/** Enlace del siguiente paso en «Por atender» (ancla del pedido o Sincronización). */
export function attentionQueueOrderHref(queueId: string, orderNumber: string) {
  if (attentionQueueOpensSync(queueId)) return syncFocusHref(orderNumber);

  const section = SECTION_BY_QUEUE[queueId] ?? "pedido-herramientas";
  return orderDetailSectionHref(orderNumber, section);
}
