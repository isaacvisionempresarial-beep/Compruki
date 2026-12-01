"use client";

import { OrderCrmPanelFormTools } from "@/components/panel/order-crm-panel-form-tools";
import { createFollowupAction } from "@/server/followup-actions";

export function OrderCrmPanelForm({
  orderNumber,
  customerName,
  phone,
  waHref,
}: {
  orderNumber: string;
  customerName: string;
  phone: string;
  waHref: string | null;
}) {
  return (
    <form action={createFollowupAction} className="mt-2 space-y-2">
      <input type="hidden" name="from" value="pedido" />
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <input type="hidden" name="customerName" value={customerName} />
      <input type="hidden" name="phone" value={phone} />
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Nota</span>
        <input
          name="note"
          required
          maxLength={400}
          title="Escribirla no envía."
          placeholder="Ej. Confirmar dirección / avisar estado"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none"
        />
      </label>
      <OrderCrmPanelFormTools waHref={waHref} />
    </form>
  );
}