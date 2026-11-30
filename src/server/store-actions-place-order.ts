"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { normalizePhone } from "@/lib/store-order";
import { assertCustomerSession } from "@/server/customer-auth";
import { saveCustomerCart } from "@/server/customer-cart";
import { placeOrder } from "@/server/order-store";
import { campaignSkusFrom, refreshOrderScreens } from "@/server/store-actions-shared";
import type { PlaceOrderState } from "@/server/store-actions-types";

export async function placeOrderAction(_state: PlaceOrderState, formData: FormData): Promise<PlaceOrderState> {
  const session = await assertCustomerSession();
  if (!session) {
    return { error: "Entra con tu cuenta para dejar el pedido. No se creó. Nadie cobra en la tienda." };
  }

  let lines: Array<{ sku: string; quantity: number; variant?: string }> = [];
  try {
    const parsed = JSON.parse(String(formData.get("lines") ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) throw new Error("invalid");
    lines = parsed.map((line) => {
      const item = line as { sku?: unknown; quantity?: unknown; variant?: unknown };
      return { sku: String(item.sku ?? ""), quantity: Number(item.quantity), variant: String(item.variant ?? "") };
    });
  } catch {
    return { error: "No se pudo leer el carrito. Vuelve a abrirlo." };
  }

  const result = await placeOrder(
    {
      idempotencyKey: String(formData.get("idempotencyKey") ?? ""),
      customerName: String(formData.get("customerName") ?? ""),
      phone: normalizePhone(String(formData.get("phone") ?? "")),
      document: String(formData.get("document") ?? ""),
      city: String(formData.get("city") ?? ""),
      department: String(formData.get("department") ?? ""),
      address: String(formData.get("address") ?? ""),
      reference: String(formData.get("reference") ?? ""),
      accepted: formData.get("accepted") === "on",
      lines,
      campaignSkus: campaignSkusFrom(formData.get("campaignSkus")),
    },
    { userId: session.user.id, email: session.profile.email || session.user.email || "" },
  );

  if (result.error || !result.order) {
    return { error: result.error ?? "No se pudo registrar el pedido." };
  }

  await saveCustomerCart(session.user.id, []);
  refreshOrderScreens();
  revalidatePath("/tienda/cuenta");
  const flag = result.repeated ? "ya=1" : "nuevo=1";
  redirect(`/tienda/pedido/${result.order.id}?t=${result.order.viewToken}&${flag}`);
}