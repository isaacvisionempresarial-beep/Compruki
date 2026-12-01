import {
  dropiHandoffText,
  readyToPrepare,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { OrderPreparePack } from "@/server/agent-order-prepare-types";
import { localBlockers, localChecklist } from "@/server/agent-order-prepare-local-parts";

export { scrubPrepareText } from "@/server/agent-order-prepare-local-scrub";

/** Plantilla local sin modelo. */
export function buildOrderPrepareTemplate(order: StoreOrder, sizeGuides: SizeGuide[] = []): OrderPreparePack {
  const blockers = localBlockers(order, sizeGuides);
  return {
    orderNumber: order.number,
    ready: blockers.length === 0 && (readyToPrepare(order) || order.status === "confirmado"),
    blockers,
    checklist: localChecklist(order, blockers),
    handoffText: dropiHandoffText(order),
    via: "plantilla",
    costEstimateCop: 0,
  };
}
