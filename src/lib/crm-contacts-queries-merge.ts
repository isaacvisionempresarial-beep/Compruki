import { STATUS_LABEL } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";
import type { CrmContact } from "@/lib/crm-contacts-types";

export { contactFromOrder } from "@/lib/crm-contacts-queries-from-order";

export function mergeOrderIntoContact(existing: CrmContact, order: StoreOrder) {
  existing.orderCount += 1;
  if (order.createdAt <= existing.latestAt) return;
  Object.assign(existing, { latestAt: order.createdAt, latestOrderNumber: order.number, latestStatus: order.status, latestStatusLabel: STATUS_LABEL[order.status] ?? order.status });
  existing.customerName = order.customerName.trim() || existing.customerName;
  existing.city = order.city.trim() || existing.city;
}
