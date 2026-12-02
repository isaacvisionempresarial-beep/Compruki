"use client";

import Link from "next/link";
import { orderFocusHref, type fichaDrift } from "@/lib/store-order";
import { driftLinkTitle } from "@/components/panel/catalog-sku-cost-drift-derived";

export function FichaDriftLinks({ drift }: { drift: ReturnType<typeof fichaDrift> }) {
  const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
  const hold = { pending: drift.pendingNumbers, cancel: drift.cancelNumbers, incidence: drift.incidenceNumbers, returned: drift.returnedNumbers };
  if (numbers.length === 0) return null;
  return (
    <p className="mt-1">
      {numbers.map((number) => <Link key={number} href={orderFocusHref(number)} title={driftLinkTitle(number, hold)} className="mr-2 font-semibold text-accent-strong">{number}</Link>)}
    </p>
  );
}
