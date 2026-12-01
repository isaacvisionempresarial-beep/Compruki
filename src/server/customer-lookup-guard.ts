"use server";

import { revalidatePath } from "next/cache";
import { CUSTOMER_BURST_ERROR, CUSTOMER_WRITE_RULE } from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export async function customerChangePaused() {
  const address = await clientAddress();
  return (await takePublicAttempt("customer-write", address, CUSTOMER_WRITE_RULE)) ? null : CUSTOMER_BURST_ERROR;
}

export function revalidateCustomerOrderViews(orderId: string) {
  revalidatePath("/panel");
  revalidatePath("/panel/pedidos");
  revalidatePath("/panel/pedidos/[number]", "page");
  revalidatePath("/panel/sincronizacion");
  revalidatePath("/panel/sincronizacion/[number]", "page");
  revalidatePath("/panel/catalogo");
  revalidatePath("/panel/rentabilidad");
  revalidatePath(`/tienda/pedido/${orderId}`);
}