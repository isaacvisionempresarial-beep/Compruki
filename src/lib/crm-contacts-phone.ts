import type { PhoneOrderChip } from "@/lib/crm-contacts-types";
import { phoneOrderChip, type PhoneOrderSource } from "@/lib/crm-contacts-phone-chip";
import { normalizeCrmPhone, phonesMatchLast10 } from "@/lib/crm-contacts-phone-match";

export { normalizeCrmPhone, phonesMatchLast10 };

/** Pedidos recientes del mismo celular (últimos 10 dígitos), del más nuevo al más viejo. */
export function recentOrdersForPhone(orders: PhoneOrderSource[], phone: string, limit = 3): { shown: PhoneOrderChip[]; extra: number } {
  if (normalizeCrmPhone(phone).length !== 10) return { shown: [], extra: 0 };
  const matched = orders
    .filter((order) => phonesMatchLast10(order.phone, phone))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const shown = matched.slice(0, Math.max(0, limit)).map(phoneOrderChip);
  return { shown, extra: Math.max(0, matched.length - shown.length) };
}
