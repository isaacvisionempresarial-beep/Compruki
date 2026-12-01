import type { StoreOrder } from "@/lib/store-order";
import type { CrmContact } from "@/lib/crm-contacts-types";
import { normalizeCrmPhone } from "@/lib/crm-contacts-phone";
import { contactFromOrder, mergeOrderIntoContact } from "@/lib/crm-contacts-queries-merge";

/**
 * Contactos derivados de pedidos (seguimiento del pedido, no difusión).
 * openByPhone: conteo de seguimientos abiertos por teléfono normalizado.
 */
export function buildCrmContacts(
  orders: StoreOrder[],
  openByPhone: Record<string, number> = {},
): CrmContact[] {
  const byPhone = new Map<string, CrmContact>();

  const sorted = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  for (const order of sorted) {
    const phone = normalizeCrmPhone(order.phone);
    if (phone.length < 7) continue;
    const existing = byPhone.get(phone);
    if (!existing) byPhone.set(phone, contactFromOrder(order, phone, openByPhone[phone] ?? 0));
    else mergeOrderIntoContact(existing, order);
  }

  return [...byPhone.values()].sort((a, b) => {
    if (b.openFollowups !== a.openFollowups) return b.openFollowups - a.openFollowups;
    return b.latestAt.localeCompare(a.latestAt);
  });
}