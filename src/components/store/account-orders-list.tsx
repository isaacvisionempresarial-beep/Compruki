import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountOrdersEmpty } from "@/components/store/account-orders-empty";
import { AccountOrdersRow } from "@/components/store/account-orders-row";

export function AccountOrdersList({ orders }: { orders: CustomerOrderSummary[] }) {
  if (orders.length === 0) return <AccountOrdersEmpty />;
  return (
    <ul className="mt-3 space-y-2">
      {orders.map((order) => <AccountOrdersRow key={order.id} order={order} />)}
    </ul>
  );
}
