"use client";

import { ConfirmationDeliveryToolsSubmit } from "@/components/store/confirmation-delivery-tools-submit";

type Props = { pending: boolean; canSave: boolean; error: string | null; previewText: string | null };

export function ConfirmationDeliveryTools({ pending, canSave, error, previewText }: Props) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p>
      <p className="mt-0.5 text-sm font-semibold">Pago contra entrega</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        Guardar la entrega no cobra. El total guardado no cambia. Pagas al recibir.
      </p>
      {previewText ? (
        <details>
          <summary className="cursor-pointer">
            <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <span className="mt-0.5 block text-sm font-semibold text-muted">Vista previa al guardar</span>
          </summary>
          <p className="mt-1 text-xs leading-5 text-muted"> El total guardado no cambia.</p>
          <p className="mt-2 text-sm leading-5 whitespace-pre-line text-muted">{previewText}</p>
        </details>
      ) : null}
      <ConfirmationDeliveryToolsSubmit pending={pending} canSave={canSave} error={error} />
    </>
  );
}
