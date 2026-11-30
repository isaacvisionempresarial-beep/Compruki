"use client";

import Link from "next/link";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import { orderFocusHref } from "@/lib/store-order";

export function InboxCrmStripOrderLinks({
  shownOrders,
  extraOrders,
  phoneKey,
  trailing = false,
}: {
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  trailing?: boolean;
}) {
  const links = (
    <>
      {shownOrders.map((order) => (
        <Link
          key={order.number}
          href={orderFocusHref(order.number)}
          className="inline-flex min-w-0 items-baseline gap-1 truncate text-ink hover:underline"
          title={`${order.number} · ${order.statusLabel} · ${order.totalLabel}`}
        >
          <span className="font-semibold">{order.number}</span>
          <span className="truncate text-muted">{order.statusLabel}</span>
          <span className="shrink-0 tabular-nums text-muted">{order.totalLabel}</span>
        </Link>
      ))}
      {extraOrders > 0 ? (
        <Link
          href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
          className="shrink-0 font-semibold text-muted hover:text-ink hover:underline"
          title={trailing ? "Ver más pedidos" : undefined}
        >
          +{extraOrders}
        </Link>
      ) : null}
    </>
  );

  if (trailing) {
    if (shownOrders.length === 0) return null;
    return (
      <span className="ml-auto flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
        {links}
      </span>
    );
  }

  return links;
}