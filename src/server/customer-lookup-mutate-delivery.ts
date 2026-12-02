"use server";
import { redirect } from "next/navigation";
import { correctDeliveryByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";
import { readDeliveryForm } from "@/server/customer-lookup-mutate-delivery-form";
export type CorrectDeliveryState = { error: string | null };
export async function correctCustomerDeliveryAction(_state: CorrectDeliveryState, formData: FormData): Promise<CorrectDeliveryState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const { id, token, input } = readDeliveryForm(formData), result = await correctDeliveryByCustomer(id, token, input);
  if (result.error || !result.order) return { error: result.error ?? "No se pudieron guardar los datos de entrega." };
  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}
