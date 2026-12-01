import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function DashboardAttentionRowAside({
  order,
  cta,
}: {
  order: StoreOrder;
  cta: string;
}) {
  return (
    <span className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
      <span className="text-right">
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Total guardado</span>
        <span className="text-sm font-semibold tabular-nums whitespace-nowrap">{formatCop(order.total)}</span>
      </span>
      <span className="inline-flex flex-wrap items-center gap-1.5">
        <StatusPill status={order.status} />
        {order.collected ? <CollectedPill /> : null}
      </span>
      <span className="text-sm font-semibold whitespace-nowrap text-primary">{cta}</span>
    </span>
  );
}
