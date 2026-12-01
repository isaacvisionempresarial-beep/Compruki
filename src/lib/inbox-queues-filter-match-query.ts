import { phonesMatchLast10 } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function conversationPassesQuery(
  item: InboxConversation,
  q: string,
  qRaw: string,
  qDigits: string,
  crmNote: string,
) {
  if (!q) return true;
  const hay = `${item.contactName} ${item.phone} ${item.lastMessagePreview} ${crmNote}`.toLowerCase();
  if (hay.includes(q)) return true;
  if (qDigits && item.phone.replace(/\D/g, "").includes(qDigits)) return true;
  return phonesMatchLast10(item.phone, qRaw);
}
