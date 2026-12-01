import { STATUS_LABEL } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";
import type { CrmContact } from "@/lib/crm-contacts-types";

export function contactFromOrder(order: StoreOrder, phone: string, openFollowups: number): CrmContact {
  return {
    phone,
    customerName: order.customerName.trim() || "Sin nombre",
    city: order.city.trim(),
    orderCount: 1,
    latestOrderNumber: order.number,
    latestStatus: order.status,
    latestStatusLabel: STATUS_LABEL[order.status] ?? order.status,
    latestAt: order.createdAt,
    openFollowups,
  };
}

export function mergeOrderIntoContact(existing: CrmContact, order: StoreOrder) {
  existing.orderCount += 1;
  if (order.createdAt <= existing.latestAt) return;
  existing.latestAt = order.createdAt;
  existing.latestOrderNumber = order.number;
  existing.latestStatus = order.status;
  existing.latestStatusLabel = STATUS_LABEL[order.status] ?? order.status;
  existing.customerName = order.customerName.trim() || existing.customerName;
  existing.city = order.city.trim() || existing.city;
}