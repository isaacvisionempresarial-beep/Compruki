import type { StoreOrder } from "@/lib/store-order";
import type { PendingApproval } from "@/server/agent-central-types";
import {
  pendingAttentionApprovals,
  pendingBuyerNoteApprovals,
} from "@/server/agent-central-pending-orders-attention";
import {
  pendingCollectApprovals,
  pendingDeliverApprovals,
  pendingDispatchApprovals,
  pendingPrepareApprovals,
} from "@/server/agent-central-pending-orders-ops";

/** Pedidos que AG-01 muestra en la bandeja (atención + colas de operación). */
export function pendingOrderApprovals(orders: StoreOrder[]): PendingApproval[] {
  return [
    ...pendingBuyerNoteApprovals(orders),
    ...pendingAttentionApprovals(orders),
    ...pendingPrepareApprovals(orders),
    ...pendingDispatchApprovals(orders),
    ...pendingDeliverApprovals(orders),
    ...pendingCollectApprovals(orders),
  ];
}
