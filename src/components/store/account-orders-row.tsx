import Link from "next/link";
import type { CustomerOrderSummary } from "@/server/customer-orders";

export function AccountOrdersRow({ order }: { order: CustomerOrderSummary }) {
  return (
    <li><Link href={`/tienda/pedido/${order.id}?t=${order.viewToken}`} className="flex items-center justify-between gap-3 rounded-[12px] border border-line bg-canvas px-3 py-2.5 transition-colors hover:border-accent/40 hover:bg-card">
        <div className="min-w-0"><p className="text-sm font-semibold">{order.number}</p><p className="mt-0.5 text-xs text-muted"><span className="font-semibold text-accent-strong">{order.statusLabel}</span>{" · "}{order.totalLabel} </p></div>
        <span className="shrink-0 text-sm font-semibold text-accent-strong">Ver</span>
      </Link></li>
  ); }
