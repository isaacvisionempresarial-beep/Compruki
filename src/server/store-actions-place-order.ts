"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { assertCustomerSession } from "@/server/customer-auth";
import { saveCustomerCart } from "@/server/customer-cart";
import { placeOrder } from "@/server/order-store";
import { refreshOrderScreens } from "@/server/store-actions-shared";
import type { PlaceOrderState } from "@/server/store-actions-types";
import { parsePlaceOrderLines } from "@/server/store-actions-place-order-parse";
import { placeOrderCheckoutInput } from "@/server/store-actions-place-order-input";

export async function placeOrderAction(_state: PlaceOrderState, formData: FormData): Promise<PlaceOrderState> {
  const session = await assertCustomerSession();
  if (!session) return { error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda." };

  const parsed = parsePlaceOrderLines(formData);
  if ("error" in parsed) return { error: parsed.error };

  const result = await placeOrder(
    placeOrderCheckoutInput(formData, parsed.lines),
    { userId: session.user.id, email: session.profile.email || session.user.email || "" },
  );

  if (result.error || !result.order) return { error: result.error ?? "No se pudo registrar el pedido." };

  await saveCustomerCart(session.user.id, []);
  refreshOrderScreens();
  revalidatePath("/tienda/cuenta");
  const flag = result.repeated ? "ya=1" : "nuevo=1";
  redirect(`/tienda/pedido/${result.order.id}?t=${result.order.viewToken}&${flag}`);
}
