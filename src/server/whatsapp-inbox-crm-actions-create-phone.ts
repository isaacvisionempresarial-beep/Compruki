import { normalizeCrmPhone, recentOrdersForPhone } from "@/lib/crm-contacts";
import { listOrders } from "@/server/order-store";
export async function followupPhoneContext(phone: string) {
  const localPhone = phone.startsWith("57") && phone.length === 12 ? phone.slice(2) : phone;
  const latestOrder = recentOrdersForPhone(await listOrders().catch(() => []), phone).shown[0];
  return { phoneKey: normalizeCrmPhone(localPhone) || localPhone, orderNumber: latestOrder?.number || "" };
}
