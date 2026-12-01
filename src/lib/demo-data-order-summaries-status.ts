import { formatDay } from "@/lib/format";
import { STATUS_LABEL, STATUS_SEQUENCE } from "@/lib/demo-data-constants";
import type { DemoOrder } from "@/lib/demo-data-order-model";
import { relativeDay } from "@/lib/demo-data-order-period";

export function countByStatus(orders: DemoOrder[]) {
  return STATUS_SEQUENCE.map((status) => ({
    status,
    label: STATUS_LABEL[status],
    count: orders.filter((order) => order.status === status).length,
  }));
}

export function orderWhen(order: DemoOrder) {
  return `${relativeDay(order.placedAt)} · ${formatDay(order.placedAt)}`;
}
