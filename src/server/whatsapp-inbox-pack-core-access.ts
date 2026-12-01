import {
  normalizeCrmPhone,
  openFollowupChipsForPhone,
  recentOrdersForPhone,
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import { listOrders } from "@/server/order-store";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export async function contextForActivePhone(
  phone: string,
  followups: Parameters<typeof openFollowupChipsForPhone>[0],
) {
  if (normalizeCrmPhone(phone).length !== 10) {
    return {
      shown: [] as PhoneOrderChip[],
      extra: 0,
      followups: [] as PhoneFollowupChip[],
    };
  }
  const orders = await listOrders();
  const phoneOrders = recentOrdersForPhone(orders, phone);
  const chips = openFollowupChipsForPhone(followups, phone);
  return {
    shown: phoneOrders.shown,
    extra: phoneOrders.extra,
    followups: chips,
  };
}

export async function requireWhatsAppAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "whatsapp_manage")) return null;
  return access;
}