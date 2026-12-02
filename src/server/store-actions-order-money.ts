"use server";

import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveFreightFromForm } from "@/server/store-actions-order-money-freight";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function saveFreightAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? ""), access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite anotar el flete.", orderId };
  if (!hasPermission(access, "orders_money")) return { error: "Tu rol no permite anotar el flete y el recaudo.", orderId };
  return saveFreightFromForm(orderId, formData, access.actorName);
}
