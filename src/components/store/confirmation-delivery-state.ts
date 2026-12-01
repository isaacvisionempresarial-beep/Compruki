"use client";

import { customerDeliveryPreviewText, validateDelivery, type CustomerOrder } from "@/lib/store-order";

export function useConfirmationDeliveryDraft(order: CustomerOrder, fields: {
  customerName: string;
  phone: string;
  documentId: string;
  department: string;
  city: string;
  address: string;
  reference: string;
}) {
  const checked = validateDelivery({
    customerName: fields.customerName,
    phone: fields.phone,
    city: fields.city,
    department: fields.department,
    address: fields.address,
    reference: fields.reference,
    document: fields.documentId,
  });
  const draft = checked.value;
  const unchanged =
    Boolean(draft) &&
    draft!.customerName === order.customerName &&
    draft!.phone === order.phone &&
    draft!.city === order.city &&
    draft!.department === (order.department ?? "") &&
    draft!.address === order.address &&
    draft!.reference === order.reference &&
    draft!.document === (order.document ?? "");
  const canSave = Boolean(draft) && !unchanged;
  const previewText =
    canSave && draft
      ? customerDeliveryPreviewText({
          number: order.number,
          customerName: draft.customerName,
          phone: draft.phone,
          document: draft.document || undefined,
          department: draft.department || undefined,
          city: draft.city,
          address: draft.address,
          reference: draft.reference,
          lines: order.lines,
          total: order.total,
        })
      : null;

  return { draft, canSave, previewText };
}
