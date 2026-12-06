import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import { formatCop, formatDay } from "@/lib/format";
import { orderCustomerPayable } from "@/lib/loyalty-math";
import type { StoreOrder } from "@/lib/store-order";
import { listOrders } from "@/server/order-store";

export type CustomerOrderSummary = {
  id: string;
  number: string;
  viewToken: string;
  status: OrderStatus;
  statusLabel: string;
  totalLabel: string;
  createdAt: string;
  dateLabel: string;
  itemsLabel: string;
  units: number;
  city: string;
};

const itemsLabel = (order: StoreOrder) => {
  const [first, ...rest] = order.lines;
  if (!first) return "Sin productos";
  return rest.length > 0 ? `${first.title} y ${rest.length} más` : first.title;
};

export async function listOrdersForCustomer(userId: string): Promise<CustomerOrderSummary[]> {
  const orders = await listOrders();
  return orders
    .filter((order) => order.customerUserId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 40)
    .map((order) => ({
      id: order.id,
      number: order.number,
      viewToken: order.viewToken,
      status: order.status,
      statusLabel: STATUS_LABEL[order.status] ?? order.status,
      totalLabel: formatCop(
        orderCustomerPayable(order.total, order.pointsDiscountCop, order.sameShipDiscountCop),
      ),
      createdAt: order.createdAt,
      dateLabel: formatDay(order.createdAt.slice(0, 10)),
      itemsLabel: itemsLabel(order),
      units: order.lines.reduce((sum, line) => sum + line.quantity, 0),
      city: order.city.trim(),
    }));
}
