"use server";

import { redirect } from "next/navigation";
import { saveBuyerNoteByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";

export type BuyerNoteState = { error: string | null };

export async function saveBuyerNoteAction(_state: BuyerNoteState, formData: FormData): Promise<BuyerNoteState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const id = String(formData.get("orderId") ?? "");
  const token = String(formData.get("token") ?? "");
  const result = await saveBuyerNoteByCustomer(id, token, String(formData.get("buyerNote") ?? ""));
  if (result.error || !result.order) return { error: result.error ?? "No se pudo guardar el aviso." };

  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}
