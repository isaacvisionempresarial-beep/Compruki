"use client";

import { useActionState } from "react";
import { markCustomerNoticeAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { CustomerNoticeCopy, CustomerNoticeTools } from "@/components/panel/order-panel-customer-notice-copy";
import type { StoreOrder } from "@/lib/store-order";

export function CustomerNotice({ order }: { order: StoreOrder }) {
  const [noticeState, noticeAction, noticePending] = useActionState(markCustomerNoticeAction, initialState);
  const marked = Boolean(order.customerNotifiedAt);
  return (
    <form action={noticeAction} className="grid gap-2">
      <input type="hidden" name="orderId" value={order.id} /><input type="hidden" name="intent" value={marked ? "quitar" : "avisar"} />
      <CustomerNoticeCopy order={order} marked={marked} />
      {noticeState.orderId === order.id && noticeState.error ? <p role="alert" className="text-sm font-semibold text-danger">{noticeState.error}</p> : null}
      <CustomerNoticeTools marked={marked} pending={noticePending} />
    </form>
  );
}
