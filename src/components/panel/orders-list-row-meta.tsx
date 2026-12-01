import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function OrdersListRowMeta({ order }: { order: StoreOrder }) {
  return (
    <>
      <span className="text-sm font-semibold tabular-nums md:pt-0.5 md:text-right">
        <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
          Total guardado
        </span>
        {formatCop(order.total)}
      </span>
      <span className="md:pt-0.5">
        <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">
          Estado
        </span>
        <span className="inline-flex flex-wrap items-center gap-1.5">
          <StatusPill status={order.status} />
          {order.collected ? <CollectedPill /> : null}
        </span>
      </span>
      <span className="text-sm font-semibold text-primary md:pt-0.5">Abrir</span>
    </>
  );
}
