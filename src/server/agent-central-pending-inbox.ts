import { listOrders } from "@/server/order-store";
import type { PendingApproval } from "@/server/agent-central-types";
import { pendingOrderApprovals } from "@/server/agent-central-pending-orders";
import { listPendingDraftApprovals } from "@/server/agent-central-pending-inbox-drafts";
import {
  listPendingFollowupApprovals,
  listPendingQuestionApprovals,
} from "@/server/agent-central-pending-inbox-items";

/** AG-01 · list_pending_approvals (pedidos + borradores + preguntas + seguimientos). */
export async function listPendingApprovals(): Promise<PendingApproval[]> {
  const [orders, draftItems, questionItems, followupItems] = await Promise.all([
    listOrders(),
    listPendingDraftApprovals(),
    listPendingQuestionApprovals(),
    listPendingFollowupApprovals(),
  ]);

  return [...pendingOrderApprovals(orders), ...draftItems, ...questionItems, ...followupItems];
}
