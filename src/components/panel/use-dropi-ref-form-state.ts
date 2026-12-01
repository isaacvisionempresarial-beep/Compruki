import { useActionState, useState } from "react";
import { dropiHandoffText, normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { saveProviderRefAction, type UpdateOrderState } from "@/server/store-actions";

const initialState: UpdateOrderState = { error: null, orderId: null };

export function useDropiRefFormState(order: StoreOrder) {
  const [value, setValue] = useState(order.providerRef ?? ""); const [syncedRef, setSyncedRef] = useState(order.providerRef);
  if (order.providerRef !== syncedRef) { setSyncedRef(order.providerRef); setValue(order.providerRef ?? ""); }
  const [refState, refAction, refPending] = useActionState(saveProviderRefAction, initialState);
  const nextRef = normalizeProviderRef(value); const currentRef = normalizeProviderRef(order.providerRef ?? "");
  const canSave = Boolean(nextRef) && nextRef !== currentRef; const previewText = canSave ? dropiHandoffText({ ...order, providerRef: nextRef }) : null;
  const wouldUnlockPrepare = canSave && order.status === "confirmado" && !currentRef;
  return { value, setValue, canSave, previewText, wouldUnlockPrepare, refState, refAction, refPending };
}
