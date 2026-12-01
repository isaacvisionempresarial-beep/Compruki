import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";
import { bestConversationsByPhone } from "@/server/whatsapp-inbox-read-conversations-merge-best";

/** Une listas sin duplicar id ni el mismo celular normalizado (gana el de más actividad). */
export function mergeInboxConversationLists(primary: InboxConversation[], extra: InboxConversation[]): InboxConversation[] {
  const all = [...primary, ...extra], { bestByPhone, noPhone } = bestConversationsByPhone(all);
  const [seen, out] = [new Set<string>(), [] as InboxConversation[]];
  for (const item of all) {
    const key = normalizeCrmPhone(item.phone);
    const chosen = key.length === 10 ? bestByPhone.get(key) : item;
    if (!chosen || seen.has(chosen.id)) continue;
    seen.add(chosen.id); out.push(chosen);
  }
  for (const item of noPhone) if (!seen.has(item.id)) { seen.add(item.id); out.push(item); }
  return out;
}
