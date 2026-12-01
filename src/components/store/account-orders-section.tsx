import type { CustomerOrderSummary } from "@/server/customer-orders";
import { AccountOrdersList } from "@/components/store/account-orders-list";

export function AccountOrdersSection({ orders }: { orders: CustomerOrderSummary[] }) {
  return (
    <section className="elevate-1 rounded-[18px] border border-line bg-card px-3.5 py-3.5 sm:px-4">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos</p>
          <h2 className="mt-0.5 text-base font-bold">Mis pedidos</h2>
        </div>
        {orders.length > 0 ? (
          <p className="text-xs font-semibold text-muted tabular-nums">{orders.length}</p>
        ) : null}
      </div>
      <AccountOrdersList orders={orders} />
    </section>
  );
}
