"use client";

import { FormTools } from "@/components/panel/order-panel-shared";
import { DeliveryFormFooterPreview } from "@/components/panel/order-panel-delivery-form-footer-preview";

export function DeliveryFormFooter({ orderId, previewText, deliveryStateOrderId, deliveryError, deliveryPending, canSave }: {
  orderId: string; previewText: string | null; deliveryStateOrderId: string | null;
  deliveryError: string | null; deliveryPending: boolean; canSave: boolean;
}) {
  return (
    <>
      <DeliveryFormFooterPreview previewText={previewText} />
      {deliveryStateOrderId === orderId && deliveryError ? <p role="alert" className="text-sm font-semibold text-danger">{deliveryError}</p> : null}
      <FormTools>
        <button type="submit" disabled={deliveryPending || !canSave} className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${deliveryPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"}`}>
          {deliveryPending ? "Guardando…" : "Guardar entrega"}
        </button>
      </FormTools>
    </>
  );
}
