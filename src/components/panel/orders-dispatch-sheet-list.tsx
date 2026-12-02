"use client";

import type { StoreOrder } from "@/lib/store-order"; import type { useDispatchSheetCopy } from "@/components/panel/orders-dispatch-sheet-copy";
import { DispatchSheetEmpty } from "@/components/panel/orders-dispatch-sheet-empty";
import { DispatchSheetRow } from "@/components/panel/orders-dispatch-sheet-row";
import { DispatchSheetBulk } from "@/components/panel/orders-dispatch-sheet-bulk";

export function DispatchSheetList({ rows, text, copiedId, failedId, copy }: { rows: StoreOrder[]; text: string } & ReturnType<typeof useDispatchSheetCopy>) {
  if (rows.length === 0) return <DispatchSheetEmpty />;
  return (
    <div className="mt-2 space-y-2">
      <ul className="space-y-2">{rows.map((order) => <DispatchSheetRow key={order.id} order={order} copiedId={copiedId} failedId={failedId} onCopy={copy} />)}</ul>
      <DispatchSheetBulk text={text} copiedId={copiedId} failedId={failedId} onCopy={copy} />
    </div>
  );
}
