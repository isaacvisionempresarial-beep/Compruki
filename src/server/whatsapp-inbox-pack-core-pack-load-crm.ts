import {
  normalizeCrmPhone,
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox-core";

export function crmByIdFromConversations(
  conversations: InboxConversation[],
  chipsByPhone: Record<string, PhoneFollowupChip>,
): Record<string, PhoneFollowupChip> {
  const crmById: Record<string, PhoneFollowupChip> = {};
  for (const item of conversations) {
    const chip = chipsByPhone[normalizeCrmPhone(item.phone)];
    if (chip) crmById[item.id] = chip;
  }
  return crmById;
}
