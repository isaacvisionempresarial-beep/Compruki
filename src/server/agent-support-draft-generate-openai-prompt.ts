import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export { SUPPORT_DRAFT_SYSTEM } from "@/server/agent-support-draft-generate-openai-system";

export function supportDraftUserPayload(order: StoreOrder) {
  const firstName = order.customerName.trim().split(/\s+/)[0] ?? "";
  return {
    number: order.number, status: order.status, statusLabel: STATUS_LABEL[order.status],
    reason: order.customerReason?.trim().slice(0, 200) || null, totalLabel: formatCop(order.total),
    hasProviderRef: Boolean(order.providerRef?.trim()), collected: order.collected, firstName: firstName.length >= 2 ? firstName : null, city: order.city,
  };
}
