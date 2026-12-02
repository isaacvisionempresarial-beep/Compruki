"use client";

import { type StoreOrder } from "@/lib/store-order";
import { ReasonActionField } from "@/components/panel/order-panel-shared-reason-action-field";

export function ReasonActionFields({ order, itemId, reason, setReason }: { order: StoreOrder; itemId: string; reason: string; setReason: (value: string) => void; }) {
  return (
    <>
      <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="intent" value={itemId} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Motivo</p>
      <ReasonActionField order={order} itemId={itemId} reason={reason} setReason={setReason} />
    </>
  );
}
