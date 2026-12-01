import Link from "next/link";
import type { CustomerOrderSummary } from "@/server/customer-orders";

export function AccountOrdersList({ orders }: { orders: CustomerOrderSummary[] }) {
  if (orders.length === 0) {
    return (
      <div className="mt-3 rounded-[12px] border border-dashed border-line bg-canvas/80 px-3 py-6 text-center">
        <p className="text-sm font-semibold">Todavía no hay pedidos</p>
        <p className="mt-1 text-xs leading-5 text-muted">Cuando confirmes uno, aparece aquí con su estado.</p>
        <Link
          href="/tienda"
          className="mt-3 inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
        >
          Ver tienda
        </Link>
      </div>
    );
  }
  return (
    <ul className="mt-3 space-y-2">
      {orders.map((order) => (
        <li key={order.id}>
          <Link
            href={`/tienda/pedido/${order.id}?t=${order.viewToken}`}
            className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-canvas px-3 py-2.5 transition-colors hover:border-accent/40 hover:bg-card"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold">{order.number}</p>
              <p className="mt-0.5 text-xs text-muted">
                <span className="font-semibold text-accent-strong">{order.statusLabel}</span>
                {" · "}
                {order.totalLabel}
              </p>
            </div>
            <span className="shrink-0 text-sm font-semibold text-accent-strong">Ver</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
