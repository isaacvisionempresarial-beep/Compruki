import { isDeliveryDraftUnchanged } from "@/components/panel/use-delivery-form-state-draft-unchanged";
import { dropiHandoffText, validateDelivery, type StoreOrder } from "@/lib/store-order";

export function buildDeliveryFormDraft(
  order: StoreOrder,
  fields: {
    name: string;
    phone: string;
    documentId: string;
    city: string;
    department: string;
    address: string;
    reference: string;
  },
) {
  const checked = validateDelivery({
    customerName: fields.name,
    phone: fields.phone,
    city: fields.city,
    department: fields.department,
    address: fields.address,
    reference: fields.reference,
    document: fields.documentId,
  });
  const draft = checked.value;
  const unchanged = isDeliveryDraftUnchanged(draft, order);
  const canSave = Boolean(draft) && !unchanged;
  const previewText =
    canSave && draft
      ? dropiHandoffText({
          ...order,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
        })
      : null;

  return { canSave, previewText };
}
