import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { listInboxMessages } from "@/server/whatsapp-inbox";
import type { InboxMessage } from "@/server/whatsapp-inbox-core";
import { contextForActivePhone } from "@/server/whatsapp-inbox-pack-core-access";

export function loadSelectedPackContext(
  tenantId: string, selected: string | null, activePhone: string,
  followups: Parameters<typeof contextForActivePhone>[1],
) {
  return Promise.all([
    selected ? listInboxMessages(tenantId, selected) : Promise.resolve([] as InboxMessage[]),
    activePhone
      ? contextForActivePhone(activePhone, followups)
      : Promise.resolve({ shown: [] as PhoneOrderChip[], extra: 0, followups: [] as PhoneFollowupChip[] }),
  ]);
}
