"use server";

import { saveClosedDepartment, saveDelivery } from "@/server/order-store";
import { readDeliveryForm } from "@/server/store-actions-order-delivery-read";
import { runOrderDeliverySave } from "@/server/store-actions-order-delivery-run";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveClosedDepartmentAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  return runOrderDeliverySave(formData, "Tu sesión no permite anotar en este pedido.", "No se pudo anotar el departamento.",
    (orderId, actor) => saveClosedDepartment(orderId, String(formData.get("department") ?? ""), actor));
}

export async function saveDeliveryAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  return runOrderDeliverySave(formData, "Tu sesión no permite corregir este pedido.", "No se pudieron guardar los datos de entrega.",
    (orderId, actor) => saveDelivery(orderId, readDeliveryForm(formData), actor));
}
