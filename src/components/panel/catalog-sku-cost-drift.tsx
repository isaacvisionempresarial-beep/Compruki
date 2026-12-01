"use client";

import Link from "next/link";
import { fichaDrift, fichaDriftNote, orderFocusHref, type StoredSkuLine } from "@/lib/store-order";

export function driftLinkTitle(
  number: string,
  hold: { pending: string[]; cancel: string[]; incidence: string[]; returned: string[] },
) {
  if (hold.pending.includes(number) || hold.cancel.includes(number)) {
    return "No entra al margen ni a la utilidad.";
  }
  if (hold.incidence.includes(number)) {
    return "No suma como venta confirmada mientras dure.";
  }
  if (hold.returned.includes(number)) {
    return "El total guardado no entra a la utilidad.";
  }
  return "";
}

export function FichaDriftNotice({
  lines,
  amounts,
}: {
  lines: StoredSkuLine[];
  amounts: { price: number | null; cost: number | null; shipping: number | null; commissions: number | null };
}) {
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