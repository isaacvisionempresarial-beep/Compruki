"use server";

import { markBuyerNoteSeen, markCustomerNotice } from "@/server/order-store";
import { runOrderNoteMark } from "@/server/store-actions-order-notes-notices-run";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function markCustomerNoticeAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  return runOrderNoteMark(formData, "avisar", "No se pudo anotar el aviso.", markCustomerNotice);
}

export async function markBuyerNoteSeenAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  return runOrderNoteMark(formData, "leer", "No se pudo marcar el aviso del comprador.", markBuyerNoteSeen);
}
