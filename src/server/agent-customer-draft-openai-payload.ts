import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";

export function customerDraftUserPayload(order: StoreOrder, template: CustomerMessageDraft): string {
  const firstName = order.customerName.trim().split(/\s+/)[0] ?? "";
  return JSON.stringify({
    firstName: firstName.length >= 2 ? firstName : null, number: order.number, status: order.status, statusLabel: STATUS_LABEL[order.status], collected: order.collected,
    totalLabel: formatCop(order.total), city: order.city, template: template.text, hasCustomerReason: Boolean(order.customerReason?.trim()),
  });
}
