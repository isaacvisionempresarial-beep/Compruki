"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertCustomerSession } from "@/server/customer-auth";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { PlaceOrderState } from "@/server/store-actions-types";
import { runPlaceOrder } from "@/server/store-actions-place-order-run";

export async function placeOrderAction(_state: PlaceOrderState, formData: FormData): Promise<PlaceOrderState> {
  const session = await assertCustomerSession();
  if (!session) return { error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda." };
  const result = await runPlaceOrder(formData, session);
  if (result.error || !result.order) return { error: result.error ?? "No se pudo registrar el pedido." };
  refreshOrderScreens(); revalidatePath("/tienda/cuenta");
  redirect(`/tienda/pedido/${result.order.id}?t=${result.order.viewToken}&${result.repeated ? "ya=1" : "nuevo=1"}`);
}
