import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { OrderEditorHeaderNav } from "@/components/panel/order-editor-header-nav";
import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorHeaderBar({ order }: { order: StoreOrder }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
        <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
        <p className="mt-1 text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}{order.department ? ` · ${order.department}` : ""}. El total guardado no cambia.</p>
        <div className="mt-2 flex flex-wrap items-center gap-2"><StatusPill status={order.status} />{order.collected ? <CollectedPill /> : null}</div>
      </div>
      <OrderEditorHeaderNav order={order} />
    </div>
  );
}
