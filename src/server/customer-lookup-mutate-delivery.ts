"use server";

import { redirect } from "next/navigation";
import { correctDeliveryByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";

export type CorrectDeliveryState = { error: string | null };

export async function correctCustomerDeliveryAction(_state: CorrectDeliveryState, formData: FormData): Promise<CorrectDeliveryState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const id = String(formData.get("orderId") ?? "");
  const token = String(formData.get("token") ?? "");
  const field = (key: string) => String(formData.get(key) ?? "");
  const result = await correctDeliveryByCustomer(id, token, {
    customerName: field("customerName"), phone: field("phone"), document: field("document"), city: field("city"),
    department: field("department"), address: field("address"), reference: field("reference"),
  });
  if (result.error || !result.order) return { error: result.error ?? "No se pudieron guardar los datos de entrega." };

  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}
