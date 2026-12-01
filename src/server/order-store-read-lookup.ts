import { normalizeOrderNumber, normalizePhone } from "@/lib/store-order";
import { readOrders } from "@/server/order-store-io";

export async function getOrder(id: string) {
  return (await readOrders()).find((order) => order.id === id) ?? null;
}

export async function findOrderForCustomer(number: string, phone: string) {
  const normalizedNumber = normalizeOrderNumber(number);
  const normalizedPhone = normalizePhone(phone);
  if (!/^P-\d{4,6}$/.test(normalizedNumber) || !/^3\d{9}$/.test(normalizedPhone)) return null;
  return (
    (await readOrders()).find(
      (order) => order.number === normalizedNumber && order.phone === normalizedPhone,
    ) ?? null
  );
}
