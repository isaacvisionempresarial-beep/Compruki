import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsFlowIssues } from "@/lib/order-attention-queue-defs-flow-issues";
import { attentionQueueDefsFlowPrep } from "@/lib/order-attention-queue-defs-flow-prep";

export function attentionQueueDefsFlow<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [...attentionQueueDefsFlowPrep<T>(), ...attentionQueueDefsFlowIssues<T>()];
}
