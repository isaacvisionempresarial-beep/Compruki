import { listOrders } from "@/server/order-store";
export async function findSyncOrder(params: Promise<{ number: string }>) {
  const { number } = await params;
  return (await listOrders()).find((item) => item.number === decodeURIComponent(number));
}
