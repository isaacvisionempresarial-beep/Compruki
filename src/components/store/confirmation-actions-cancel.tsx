"use client";
import { useActionState, useState } from "react";
import { customerStatusNote, type CustomerOrder } from "@/lib/store-order";
import { cancelCustomerOrderAction } from "@/server/customer-lookup";
import { cancelInitial } from "@/components/store/confirmation-shared";
import { CustomerCancelFields } from "@/components/store/confirmation-actions-cancel-fields";
import { CustomerCancelTools } from "@/components/store/confirmation-actions-cancel-tools";
export function CustomerCancel({ order, token }: { order: CustomerOrder; token: string }) {
  const [state, action, pending] = useActionState(cancelCustomerOrderAction, cancelInitial), [reason, setReason] = useState("");
  const next = reason.trim().replace(/\s+/g, " "), canSave = Boolean(next) && next.length <= 160;
  const preview = canSave ? customerStatusNote("cancelado", next, true, order.collected) : null;
  return (
    <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="token" value={token} />
      <CustomerCancelFields reason={reason} setReason={setReason} preview={preview} />
      <CustomerCancelTools pending={pending} canSave={canSave} error={state.error} />
    </form>
  );
}
