"use client";

import { FormTools } from "@/components/panel/order-panel-shared";

export function DeliveryFormFooter({
  orderId,
  previewText,
  deliveryStateOrderId,
  deliveryError,
  deliveryPending,
  canSave,
}: {
  orderId: string;
  previewText: string | null;
  deliveryStateOrderId: string | null;
  deliveryError: string | null;
  deliveryPending: boolean;
  canSave: boolean;
}) {
  return (
    <>
      {previewText ? (
        <p className="text-sm leading-5 text-ink">
          Si guardas, el texto para Dropi queda así. Dropi no está conectado: no crea el pedido ahí. El total guardado no cambia.
          <span className="mt-1 block whitespace-pre-line font-normal text-muted">{previewText}</span>
        </p>
      ) : null}
      {deliveryStateOrderId === orderId && deliveryError ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {deliveryError}
        </p>
      ) : null}
      <FormTools>
        <button
          type="submit"
          disabled={deliveryPending || !canSave}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
            deliveryPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
          }`}
        >
          {deliveryPending ? "Guardando…" : "Guardar entrega"}
        </button>
      </FormTools>
    </>
  );
}