"use client";

import { ConfirmationDeliveryToolsPreview } from "@/components/store/confirmation-delivery-tools-preview";
import { ConfirmationDeliveryToolsSubmit } from "@/components/store/confirmation-delivery-tools-submit";

type Props = { pending: boolean; canSave: boolean; error: string | null; previewText: string | null };

export function ConfirmationDeliveryTools({ pending, canSave, error, previewText }: Props) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pago</p><p className="mt-0.5 text-sm font-semibold">Pago contra entrega</p>
      <p className="mt-0.5 text-xs leading-5 text-muted">Guardar la entrega no cobra. El total guardado no cambia. Pagas al recibir.</p>
      <ConfirmationDeliveryToolsPreview previewText={previewText} />
      <ConfirmationDeliveryToolsSubmit pending={pending} canSave={canSave} error={error} />
    </>
  );
}
