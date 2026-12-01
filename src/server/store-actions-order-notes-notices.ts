"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import { saveInternalNote } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export {
  markCustomerNoticeAction,
  markBuyerNoteSeenAction,
} from "@/server/store-actions-order-notes-notices-mark";

export async function saveInternalNoteAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite anotar en este pedido.", orderId };
  }

  const result = await saveInternalNote(orderId, String(formData.get("internalNote") ?? ""), access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo guardar la nota.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  return { error: null, orderId };
}
