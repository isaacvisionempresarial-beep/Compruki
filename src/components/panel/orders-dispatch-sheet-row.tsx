"use client";

import { dropiHandoffText, type StoreOrder } from "@/lib/store-order";
import { DispatchSheetRowActions } from "@/components/panel/orders-dispatch-sheet-row-actions";

export function DispatchSheetRow({
  order,
  copiedId,
  failedId,
  onCopy,
}: {
  order: StoreOrder;
  copiedId: string | null;
  failedId: string | null;
  onCopy: (id: string, value: string) => void;
}) {
  const handoff = dropiHandoffText(order);

  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-bold">{order.number}</p>
          <p className="mt-0.5 text-sm font-semibold">{order.customerName}</p>
          <p className="mt-0.5 text-xs text-muted">
            {order.phone}
            {" · "}
            {[order.city, order.department].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-1 text-xs leading-5 text-muted">
            {order.address}
            {order.reference ? ` · ${order.reference}` : ""}
          </p>
        </div>
        <DispatchSheetRowActions order={order} copiedId={copiedId} handoff={handoff} onCopy={onCopy} />
      </div>
      {failedId === order.id ? (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          No se pudo copiar. Intenta de nuevo.
        </p>
      ) : null}
    </li>
  );
}
