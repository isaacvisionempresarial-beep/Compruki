"use client";
import { type CustomerOrder } from "@/lib/store-order";
import { useCustomerCancel } from "@/components/store/use-customer-cancel";
import { CustomerCancelFields } from "@/components/store/confirmation-actions-cancel-fields";
import { CustomerCancelTools } from "@/components/store/confirmation-actions-cancel-tools";
export function CustomerCancel({ order, token }: { order: CustomerOrder; token: string }) {
  const { state, action, pending, reason, setReason, canSave, preview } = useCustomerCancel(order);
  return <form action={action} className="rounded-[10px] border border-line bg-canvas px-3 py-2">
    <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="token" value={token} />
    <CustomerCancelFields reason={reason} setReason={setReason} preview={preview} />
    <CustomerCancelTools pending={pending} canSave={canSave} error={state.error} />
  </form>;
}
