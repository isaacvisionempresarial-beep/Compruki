"use server";

import { redirect } from "next/navigation";
import {
  cancelOrderByCustomer,
  chooseSizeByCustomer,
  correctDeliveryByCustomer,
  saveBuyerNoteByCustomer,
} from "@/server/order-store";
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

export type ChooseSizeState = { error: string | null };

export async function chooseCustomerSizeAction(_state: ChooseSizeState, formData: FormData): Promise<ChooseSizeState> {
  const paused = await customerChangePaused();
  if (paused) return { error: paused };
  const id = String(formData.get("orderId") ?? "");
  const token = String(formData.get("token") ?? "");
  const skus = formData.getAll("sku").map(String);
  const variants = formData.getAll("variant").map(String);
  const nexts = formData.getAll("next").map(String);
  if (skus.length !== variants.length || skus.length !== nexts.length) {
    return { error: "Un producto del pedido ya no coincide." };
  }
  const result = await chooseSizeByCustomer(
    id,
    token,
    skus.map((sku, index) => ({ sku, variant: variants[index] ?? "", nextVariant: nexts[index] ?? "" })),
  );
  if (result.error || !result.order) return { error: result.error ?? "No se pudo guardar la talla o el tamaño." };
  if (!result.saved) return { error: null };

  revalidateCustomerOrderViews(result.order.id);
  redirect(`/tienda/pedido/${result.order.id}?t=${token}`);
}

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