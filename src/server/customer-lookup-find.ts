"use server";

import { redirect } from "next/navigation";
import { normalizeOrderNumber, normalizePhone } from "@/lib/store-order";
import { findOrderForCustomer } from "@/server/order-store";
import { clientAddress } from "@/server/public-guard";
import { lookupBlockedMessage } from "@/server/customer-lookup-find-guard";

export type LookupOrderState = { error: string | null };

export async function lookupOrderAction(_state: LookupOrderState, formData: FormData): Promise<LookupOrderState> {
  const number = normalizeOrderNumber(String(formData.get("number") ?? "")), phone = normalizePhone(String(formData.get("phone") ?? "")), address = await clientAddress();
  const blocked = await lookupBlockedMessage(number, phone, address);
  if (blocked) return { error: blocked };

  const order = await findOrderForCustomer(number, phone); if (!order) return { error: "No encontramos un pedido con ese número y ese celular." };

  redirect(`/tienda/pedido/${order.id}?t=${order.viewToken}`);
}
