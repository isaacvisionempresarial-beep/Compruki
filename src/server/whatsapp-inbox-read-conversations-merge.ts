import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

/** Une listas sin duplicar id ni el mismo celular normalizado (gana el de más actividad). */
export function mergeInboxConversationLists(
  primary: InboxConversation[],
  extra: InboxConversation[],
): InboxConversation[] {
  const bestByPhone = new Map<string, InboxConversation>();
  const noPhone: InboxConversation[] = [];
  for (const item of [...primary, ...extra]) {
    const key = normalizeCrmPhone(item.phone);
    if (key.length !== 10) {
      if (!noPhone.some((row) => row.id === item.id)) noPhone.push(item);
      continue;
    }
    const prev = bestByPhone.get(key);
    if (!prev || (item.lastMessageAt || "") > (prev.lastMessageAt || "")) {
      bestByPhone.set(key, item);
    }
  }
  const seen = new Set<string>();
  const out: InboxConversation[] = [];
  for (const item of primary) {
    const key = normalizeCrmPhone(item.phone);
    const chosen = key.length === 10 ? bestByPhone.get(key) : item;
    if (!chosen || seen.has(chosen.id)) continue;
    seen.add(chosen.id);
    out.push(chosen);
  }
  for (const item of extra) {
    const key = normalizeCrmPhone(item.phone);
    const chosen = key.length === 10 ? bestByPhone.get(key) : item;
    if (!chosen || seen.has(chosen.id)) continue;
    seen.add(chosen.id);
    out.push(chosen);
  }
  for (const item of noPhone) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}