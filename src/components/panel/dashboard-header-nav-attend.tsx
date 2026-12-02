"use client";

import Link from "next/link";

export function DashboardHeaderNavAttend({ orderWorkYours }: { orderWorkYours: number }) {
  return (
    <Link href="/panel/pedidos#por-atender" className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3.5 text-sm font-semibold whitespace-nowrap text-on-dark hover:bg-primary-soft">
      Atender
      {orderWorkYours > 0 ? <span className="ml-2 rounded-[8px] bg-on-dark/15 px-1.5 py-0.5 text-xs font-bold tabular-nums">{orderWorkYours}</span> : null}
    </Link>
  );
}
