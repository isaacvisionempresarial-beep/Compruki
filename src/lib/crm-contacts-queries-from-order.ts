import { STATUS_LABEL } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";
import type { CrmContact } from "@/lib/crm-contacts-types";

export function contactFromOrder(order: StoreOrder, phone: string, openFollowups: number): CrmContact {
  return {
    phone, customerName: order.customerName.trim() || "Sin nombre", city: order.city.trim(), orderCount: 1,
    latestOrderNumber: order.number, latestStatus: order.status, latestStatusLabel: STATUS_LABEL[order.status] ?? order.status,
    latestAt: order.createdAt, openFollowups,
  };
}
