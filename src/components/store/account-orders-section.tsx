import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountOrdersList } from "@/components/store/account-orders-list";
import { AccountOrdersSectionHeader } from "@/components/store/account-orders-section-header";

export function AccountOrdersSection({ orders }: { orders: CustomerOrderSummary[] }) {
  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-3.5 py-3.5 sm:px-4">
      <AccountOrdersSectionHeader count={orders.length} />
      <AccountOrdersList orders={orders} />
    </section>
  );
}
