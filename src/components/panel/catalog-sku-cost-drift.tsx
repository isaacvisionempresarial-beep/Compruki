"use client";

import Link from "next/link";
import { fichaDrift, fichaDriftNote, orderFocusHref } from "@/lib/store-order";
import { driftLinkTitle } from "@/components/panel/catalog-sku-cost-drift-derived";
import type { FichaDriftNoticeProps } from "@/components/panel/catalog-sku-cost-drift-props";

export { driftLinkTitle } from "@/components/panel/catalog-sku-cost-drift-derived";

export function FichaDriftNotice({ lines, amounts }: FichaDriftNoticeProps) {
  const drift = fichaDrift(lines, amounts);
  const note = fichaDriftNote(drift, amounts.price);
  if (!note) return null;
  const numbers = [...new Set([...drift.priceNumbers, ...drift.costNumbers])];
  const hold = {
    pending: drift.pendingNumbers,
    cancel: drift.cancelNumbers,
    incidence: drift.incidenceNumbers,
    returned: drift.returnedNumbers,
  };
  return (
    <div className="mt-2 text-sm leading-5 text-warning">
      <p>{note}</p>
      {numbers.length > 0 ? (
        <p className="mt-1">
          {numbers.map((number) => (
            <Link
              key={number}
              href={orderFocusHref(number)}
              title={driftLinkTitle(number, hold)}
              className="mr-2 font-semibold text-accent-strong"
            >
              {number}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  );
}