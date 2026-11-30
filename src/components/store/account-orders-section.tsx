import Link from "next/link";
import type { CustomerOrderSummary } from "@/server/customer-orders";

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
      {orders.length === 0 ? (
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
      ) : (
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
      )}
    </section>
  );
}