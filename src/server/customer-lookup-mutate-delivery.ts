"use server";

import { redirect } from "next/navigation";
import { correctDeliveryByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";

export type CorrectDeliveryState = { error: string | null };

export async function correctCustomerDeliveryAction(
  _state: CorrectDeliveryState,
  formData: FormData,
): Promise<CorrectDeliveryState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const id = String(formData.get("orderId") ?? "");
  const token = String(formData.get("token") ?? "");
  const result = await correctDeliveryByCustomer(id, token, {
    customerName: String(formData.get("customerName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    document: String(formData.get("document") ?? ""),
    city: String(formData.get("city") ?? ""),
    department: String(formData.get("department") ?? ""),
    address: String(formData.get("address") ?? ""),
    reference: String(formData.get("reference") ?? ""),
  });
  if (result.error || !result.order) return { error: result.error ?? "No se pudieron guardar los datos de entrega." };

  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}
