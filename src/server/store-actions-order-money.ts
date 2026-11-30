"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveFreight } from "@/server/order-store";
import { readPesos, refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveFreightAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite anotar el flete.", orderId };
  }
  if (!hasPermission(access, "orders_money")) {
    return { error: "Tu rol no permite anotar el flete y el recaudo.", orderId };
  }

  const shipping = readPesos(String(formData.get("actualShipping") ?? ""), "el flete");
  const returning = readPesos(String(formData.get("returnFreight") ?? ""), "el flete");
  const collection = readPesos(String(formData.get("collectionCost") ?? ""), "el recaudo");
  if (shipping.error || returning.error || collection.error) {
    return { error: shipping.error ?? returning.error ?? collection.error, orderId };
  }

  const result = await saveFreight(
    orderId,
    { actualShipping: shipping.value, returnFreight: returning.value, collectionCost: collection.value },
    access.actorName,
  );
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo guardar el flete.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath("/panel");
  return { error: null, orderId };
}