import { CustomerBuyerNoteTools } from "@/components/store/confirmation-actions-buyer-note-tools";
import { CustomerBuyerNotePreview } from "@/components/store/confirmation-actions-buyer-note-preview";
import { CustomerBuyerNoteFields } from "@/components/store/confirmation-actions-buyer-note-fields";

type Props = { orderId: string; token: string; value: string; setValue: (value: string) => void; next: string; canSave: boolean; pending: boolean; error: string | null };

export function CustomerBuyerNoteBody({ orderId, token, value, setValue, next, canSave, pending, error }: Props) {
  return (
    <>
      <CustomerBuyerNoteFields orderId={orderId} token={token} value={value} setValue={setValue} />
      {canSave ? <CustomerBuyerNotePreview next={next} /> : null}
      <CustomerBuyerNoteTools pending={pending} canSave={canSave} error={error} />
    </>
  );
}
