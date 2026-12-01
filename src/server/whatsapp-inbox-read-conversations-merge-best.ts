import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

/** Mejor chat por celular normalizado (gana el de más actividad); sin celular válido van aparte. */
export function bestConversationsByPhone(items: InboxConversation[]) {
  const bestByPhone = new Map<string, InboxConversation>(), noPhone: InboxConversation[] = [];
  for (const item of items) {
    const key = normalizeCrmPhone(item.phone);
    if (key.length !== 10) { if (!noPhone.some((row) => row.id === item.id)) noPhone.push(item); continue; }
    const prev = bestByPhone.get(key);
    if (!prev || (item.lastMessageAt || "") > (prev.lastMessageAt || "")) bestByPhone.set(key, item);
  }
  return { bestByPhone, noPhone };
}
