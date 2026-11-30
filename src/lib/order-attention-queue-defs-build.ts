import type { CostGuide } from "@/lib/order-costs";
import type { SizeGuide } from "@/lib/order-size";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsCapture } from "@/lib/order-attention-queue-defs-capture";
import { attentionQueueDefsFlow } from "@/lib/order-attention-queue-defs-flow";
import { attentionQueueDefsMoney } from "@/lib/order-attention-queue-defs-money";

export function attentionQueueDefs<T extends AttentionOrder>(
  guides: SizeGuide[] = [],
  canManageOrderMoney = true,
  costGuides: CostGuide[] = [],
): AttentionQueueDef<T>[] {
  return [
    ...attentionQueueDefsCapture<T>(guides),
    ...attentionQueueDefsFlow<T>(),
    ...attentionQueueDefsMoney<T>(canManageOrderMoney, costGuides),
  ];
}