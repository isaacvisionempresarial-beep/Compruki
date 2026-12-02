"use client";

import { dropiHandoffText, type StoreOrder } from "@/lib/store-order";
import { DispatchSheetRowActions } from "@/components/panel/orders-dispatch-sheet-row-actions";
import { OrdersDispatchSheetRowInfo } from "@/components/panel/orders-dispatch-sheet-row-info";

export function DispatchSheetRow({ order, copiedId, failedId, onCopy }: { order: StoreOrder; copiedId: string | null; failedId: string | null; onCopy: (id: string, value: string) => void }) {
  return (
    <li className="elevate-1 rounded-[14px] border border-line bg-card px-3 py-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2"><OrdersDispatchSheetRowInfo order={order} /><DispatchSheetRowActions order={order} copiedId={copiedId} handoff={dropiHandoffText(order)} onCopy={onCopy} /></div>
      {failedId === order.id ? <p role="alert" className="mt-2 text-sm font-semibold text-danger">No se pudo copiar. Intenta de nuevo.</p> : null}
    </li>
  );
}
