"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import { saveClosedDepartment, saveDelivery, saveProviderRef } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveProviderRefAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite anotar el número de Dropi.", orderId };
    }

  const clearing = formData.get("intent") === "quitar";
  const result = await saveProviderRef(orderId, clearing ? null : String(formData.get("providerRef") ?? ""), access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo anotar el número de Dropi.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  return { error: null, orderId };
}

export async function saveClosedDepartmentAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite anotar en este pedido.", orderId };
    }

  const result = await saveClosedDepartment(orderId, String(formData.get("department") ?? ""), access.actorName);
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo anotar el departamento.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}

export async function saveDeliveryAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
    if (!access) {
      return { error: "Tu sesión no permite corregir este pedido.", orderId };
    }

  const result = await saveDelivery(
    orderId,
    {
      customerName: String(formData.get("customerName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      document: String(formData.get("document") ?? ""),
      city: String(formData.get("city") ?? ""),
      department: String(formData.get("department") ?? ""),
      address: String(formData.get("address") ?? ""),
      reference: String(formData.get("reference") ?? ""),
    },
    access.actorName,
  );
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudieron guardar los datos de entrega.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}