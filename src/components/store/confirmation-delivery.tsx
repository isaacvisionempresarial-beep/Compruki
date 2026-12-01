"use client";

import type { CustomerOrder } from "@/lib/store-order";
import { ConfirmationDeliveryAddress } from "@/components/store/confirmation-delivery-address";
import { ConfirmationDeliveryHead } from "@/components/store/confirmation-delivery-head";
import { ConfirmationDeliveryTools } from "@/components/store/confirmation-delivery-tools";
import { useConfirmationDelivery } from "@/components/store/use-confirmation-delivery";

export function CustomerDelivery({ order, token }: { order: CustomerOrder; token: string }) {
  const { state, action, pending, fields, canSave, previewText } = useConfirmationDelivery(order);

  return (
    <form action={action} className="elevate-1 space-y-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <ConfirmationDeliveryHead orderId={order.id} token={token} />
      <ConfirmationDeliveryAddress {...fields} />
      <ConfirmationDeliveryTools pending={pending} canSave={canSave} error={state.error} previewText={previewText} />
    </form>
  );
}
