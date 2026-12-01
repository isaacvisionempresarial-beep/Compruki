"use server";

import { redirect } from "next/navigation";
import { LOOKUP_BURST_ERROR, LOOKUP_IP_RULE, LOOKUP_PHONE_RULE } from "@/lib/public-limits";
import { normalizeOrderNumber, normalizePhone } from "@/lib/store-order";
import { findOrderForCustomer } from "@/server/order-store";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";

export type LookupOrderState = { error: string | null };

export async function lookupOrderAction(_state: LookupOrderState, formData: FormData): Promise<LookupOrderState> {
  const number = normalizeOrderNumber(String(formData.get("number") ?? ""));
  const phone = normalizePhone(String(formData.get("phone") ?? ""));
  const address = await clientAddress();
  const invalid = !/^P-\d{4,6}$/.test(number) ? "Escribe el número del pedido, por ejemplo P-2001." : !/^3\d{9}$/.test(phone) ? "Escribe el celular de 10 dígitos que dejaste en el pedido." : null;
  if (invalid) return { error: (await takePublicAttempt("lookup-ip", address, LOOKUP_IP_RULE)) ? invalid : LOOKUP_BURST_ERROR };
  if (!(await takePublicAttempt("lookup-ip", address, LOOKUP_IP_RULE)) || !(await takePublicAttempt("lookup-phone", phone, LOOKUP_PHONE_RULE))) return { error: LOOKUP_BURST_ERROR };

  const order = await findOrderForCustomer(number, phone);
  if (!order) return { error: "No encontramos un pedido con ese número y ese celular." };

  redirect(`/tienda/pedido/${order.id}?t=${order.viewToken}`);
}