import Link from "next/link";
import { StatusPill } from "@/components/panel/status-pill";
import { syncGrid } from "@/components/panel/sync-screen-shared";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import { syncFocusHref, type StoreOrder } from "@/lib/store-order";

export function SyncHead() {
  return (
    <div className={cx("hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid", syncGrid)}>
      <span>Pedido</span>
      <span>Cliente</span>
      <span>Estado</span>
      <span>Número</span>
      <span>Herramienta</span>
    </div>
  );
}

export function SyncRow({ order, note, number, cta = "Anotar número" }: { order: StoreOrder; note?: string; number?: string; cta?: string }) {
  const written = number?.trim() ?? "";
  return (
    <li>
      <Link href={syncFocusHref(order.number)} className={cx("grid items-start gap-3 px-3 py-2 text-sm hover:bg-canvas md:gap-4", syncGrid)}>
        <span>
          <span className="text-sm font-bold">{order.number}</span>
          <span className="mt-0.5 block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">{order.customerName}</span>
          <span className="mt-0.5 block text-xs text-muted">
            {order.city}
            {order.department ? ` · ${order.department}` : ""}
          </span>
          {note ? <span className="mt-1.5 block text-xs font-semibold leading-5 text-warning">{note}</span> : null}
        </span>
        <span className="md:pt-0.5">
          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Estado</span>
          <StatusPill status={order.status} />
        </span>
        <span className="md:pt-0.5">
          <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-muted uppercase md:hidden">Número</span>
          {written ? <span className="font-semibold">{written}</span> : <span className="font-semibold text-warning">Sin anotar</span>}
        </span>
        <span className="font-semibold text-primary md:pt-0.5">{cta}</span>
      </Link>
    </li>
  );
}