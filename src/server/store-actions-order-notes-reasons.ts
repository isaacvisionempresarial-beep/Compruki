"use server";
import { saveIncidenceReason, saveReturnReason } from "@/server/order-store";
import { saveReasonFromForm } from "@/server/store-actions-order-notes-reasons-save";
import type { UpdateOrderState } from "@/server/store-actions-types";
export async function saveIncidenceReasonAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> { return saveReasonFromForm(saveIncidenceReason, formData); }
export async function saveReturnReasonAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> { return saveReasonFromForm(saveReturnReason, formData); }
