"use client";

import { useActionState } from "react";
import { formatDay } from "@/lib/format";
import { markCustomerNoticeAction } from "@/server/store-actions";
import { FormTools, initialState } from "@/components/panel/order-panel-shared";
import type { StoreOrder } from "@/lib/store-order";

export function CustomerNotice({ order }: { order: StoreOrder }) {
  const [noticeState, noticeAction, noticePending] = useActionState(markCustomerNoticeAction, initialState);
  const marked = Boolean(order.customerNotifiedAt);
  return (
    <form action={noticeAction} className="grid gap-2">
      <input type="hidden" name="orderId" value={order.id} />
      <input type="hidden" name="intent" value={marked ? "quitar" : "avisar"} />
      {marked ? (
        <p className="text-sm leading-5 text-ink">
          Avisaste al cliente el {formatDay(order.customerNotifiedAt?.slice(0, 10) ?? "")}. Desde aquí no se envió. Si
          quitas la marca, vuelve a la lista de los que faltan por avisar. No envía el mensaje ni abre WhatsApp. El
          total guardado no cambia.
        </p>
      ) : (
        <p className="text-sm leading-5 text-ink">
          Si marcas, queda anotado que avisaste. El estado del pedido no cambia. No envía el mensaje ni abre WhatsApp.
          El total guardado no cambia.
        </p>
      )}
      {noticeState.orderId === order.id && noticeState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {noticeState.error}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          title="No envía el mensaje ni cobra. El total guardado no cambia."
          disabled={noticePending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait"
        >
          {marked ? "Quitar aviso" : "Ya avisé al cliente"}
        </button>
      </FormTools>
    </form>
  );
}