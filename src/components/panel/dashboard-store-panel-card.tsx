"use client";

import Link from "next/link";
import { formatCop } from "@/lib/format";
import { orderFocusHref } from "@/lib/store-order";
import type { DashboardStoreStatCard } from "@/components/panel/dashboard-store-panel-shared";

export function DashboardStorePanelCard({ card }: { card: DashboardStoreStatCard }) {
  return (
    <li className="elevate-1 rounded-[12px] border border-line bg-card px-3 py-2">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{card.label}</p>
        <p className="text-[11px] text-muted tabular-nums">{card.count} {card.count === 1 ? "pedido" : "pedidos"}</p>
      </div>
      <p className="mt-1 text-lg leading-5 font-extrabold tracking-tight tabular-nums">{formatCop(card.amount)}</p>
      <p className="mt-0.5 text-[11px] leading-4 text-muted">{card.hint}</p>
      {card.numbers.length > 0 ? (
        <ul className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-sm leading-5">
          {card.numbers.map((number) => (
            <li key={number}><Link href={orderFocusHref(number)} className="font-semibold text-accent-strong">{number}</Link></li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
