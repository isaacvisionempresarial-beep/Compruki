"use client";

import { freightInput } from "@/components/panel/order-panel-shared";

export function DeliveryContactDocumentField({
  orderId,
  documentId,
  setDocumentId,
}: {
  orderId: string;
  documentId: string;
  setDocumentId: (value: string) => void;
}) {
  return (
    <label className="text-sm font-semibold" htmlFor={`entrega-cedula-${orderId}`}>
      Cédula de quien recibe
      <input
        id={`entrega-cedula-${orderId}`}
        name="document"
        inputMode="numeric"
        autoComplete="off"
        value={documentId}
        onChange={(event) => setDocumentId(event.target.value)}
        className={freightInput}
      />
      <span className="mt-1 block font-normal leading-5 text-muted">
        Opcional. De 6 a 10 dígitos, sin puntos. Vacío: se quita. Sale en el texto para Dropi y en la confirmación. No va
        en el mensaje de estado. El total guardado no cambia.
      </span>
    </label>
  );
}
