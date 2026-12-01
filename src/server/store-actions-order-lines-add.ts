"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { addOrderLine } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { UpdateOrderState } from "@/server/store-actions-types";

export async function addOrderLineAction(_state: UpdateOrderState, formData: FormData): Promise<UpdateOrderState> {
  const orderId = String(formData.get("orderId") ?? "");
  const access = await assertPanelAccess();
  if (!access) {
    return { error: "Tu sesión no permite corregir este pedido.", orderId };
  }
  if (!hasPermission(access, "orders_money")) {
    return { error: "Tu rol no permite agregar productos al pedido.", orderId };
  }

  const result = await addOrderLine(
    orderId,
    {
      sku: String(formData.get("sku") ?? ""),
      variant: String(formData.get("variant") ?? ""),
      quantity: Number(formData.get("quantity")),
    },
    access.actorName,
  );
  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo agregar el producto.", orderId };
  }

  refreshOrderScreens();
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath(`/tienda/pedido/${orderId}`);
  return { error: null, orderId };
}
