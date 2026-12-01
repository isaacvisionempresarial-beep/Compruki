"use server";

import { redirect } from "next/navigation";
import { chooseSizeByCustomer } from "@/server/order-store";
import { customerChangePaused, revalidateCustomerOrderViews } from "@/server/customer-lookup-guard";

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
