import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { normalizeWaPhone } from "@/server/whatsapp/connection";

export function inboxConversationPhoneVariants(phones: string[]): string[] {
  const variants = new Set<string>();
  for (const raw of phones) {
    const local = normalizeCrmPhone(raw);
    if (local.length === 10) {
      variants.add(local);
      variants.add(`57${local}`);
    }
    const wa = normalizeWaPhone(raw);
    if (wa) variants.add(wa);
  }
  return [...variants];
}