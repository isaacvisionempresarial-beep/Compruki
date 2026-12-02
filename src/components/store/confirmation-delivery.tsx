"use client";
import type { CustomerOrder } from "@/lib/store-order";
import { ConfirmationDeliveryBody } from "@/components/store/confirmation-delivery-body";
import { useConfirmationDelivery } from "@/components/store/use-confirmation-delivery";
export function CustomerDelivery({ order, token }: { order: CustomerOrder; token: string }) {
  const { state, action, pending, fields, canSave, previewText } = useConfirmationDelivery(order);
  return (
    <form action={action} className="elevate-1 space-y-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <ConfirmationDeliveryBody orderId={order.id} token={token} fields={fields} pending={pending} canSave={canSave} error={state.error} previewText={previewText} />
    </form>
  );
}
