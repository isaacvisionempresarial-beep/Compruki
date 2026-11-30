"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import {
  markBuyerNoteSeen,
  markCustomerNotice,
  saveIncidenceReason,
  saveInternalNote,
  saveReturnReason,
} from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveIncidenceReasonAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite anotar en este pedido.", orderId };
    }

  const result = await saveIncidenceReason(orderId, String(formData.get("customerReason") ?? ""), access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo guardar el motivo.", orderId };
  }
  if (!result.saved) return { error: null, orderId };

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}

export async function saveReturnReasonAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite anotar en este pedido.", orderId };
    }

  const result = await saveReturnReason(orderId, String(formData.get("customerReason") ?? ""), access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo guardar el motivo.", orderId };
  }
  if (!result.saved) return { error: null, orderId };

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}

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

export async function markCustomerNoticeAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite anotar en este pedido.", orderId };
    }

  const intent = formData.get("intent") === "quitar" ? "quitar" : "avisar";
  const result = await markCustomerNotice(orderId, intent, access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo anotar el aviso.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  return { error: null, orderId };
}

export async function markBuyerNoteSeenAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite anotar en este pedido.", orderId };
  }

  const intent = formData.get("intent") === "quitar" ? "quitar" : "leer";
  const result = await markBuyerNoteSeen(orderId, intent, access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo marcar el aviso del comprador.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  return { error: null, orderId };
}