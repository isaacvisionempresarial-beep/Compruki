"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess } from "@/server/panel-auth";
import { saveProviderRef } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export {
  saveClosedDepartmentAction,
  saveDeliveryAction,
} from "@/server/store-actions-order-delivery-save";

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
