import { StatusPill } from "@/components/panel/status-pill";
import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function SyncOrderPageHeader({ order }: { order: StoreOrder }) {
  return (
    <div className="mt-0.5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
        <p className="mt-1 text-sm text-muted">
          Sincronización. {formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}
          {order.department ? ` · ${order.department}` : ""}
        </p>
      </div>
      <StatusPill status={order.status} />
    </div>
  );
}
