"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { saveOrderLines } from "@/server/order-store";
import { lineEditsFrom, refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export { addOrderLineAction } from "@/server/store-actions-order-lines-add";

export async function saveOrderLinesAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite corregir este pedido.", orderId };
  }

  const drafts = lineEditsFrom(formData.get("lines"));
  if (!drafts) return { error: "No se pudieron leer los productos.", orderId };

  const result = await saveOrderLines(orderId, drafts, access.actorName, {
    restrictMoney: !hasPermission(access, "orders_money"),
  });
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudieron guardar las cantidades.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}
