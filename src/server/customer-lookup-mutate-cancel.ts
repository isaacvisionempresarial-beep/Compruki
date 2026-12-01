"use server";

import { redirect } from "next/navigation";
import { cancelOrderByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";

export type CancelCustomerOrderState = { error: string | null };

export async function cancelCustomerOrderAction(
  _state: CancelCustomerOrderState,
  formData: FormData,
): Promise<CancelCustomerOrderState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const id = String(formData.get("orderId") ?? "");
  const token = String(formData.get("token") ?? "");
  const result = await cancelOrderByCustomer(id, token, String(formData.get("reason") ?? ""));
  if (result.error || !result.order) return { error: result.error ?? "No se pudo cancelar el pedido." };

  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}
