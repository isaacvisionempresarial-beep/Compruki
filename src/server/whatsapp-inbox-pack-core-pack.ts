import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import {
  listInboxMessages,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import type { InboxMessage } from "@/server/whatsapp-inbox-core";
import { markConversationRead } from "@/server/whatsapp-inbox-mutate";
import type { InboxActionState } from "@/server/whatsapp-inbox-pack-types";
import { contextForActivePhone } from "@/server/whatsapp-inbox-pack-core-access";
import { loadPackConversations } from "@/server/whatsapp-inbox-pack-core-pack-load";

export async function pack(
  tenantId: string,
  activeId: string | null,
  opts?: { pressureFilter?: InboxPressureFilter | null; actorUserId?: string },
): Promise<Omit<InboxActionState, "error" | "ok">> {
  const { conversations, followups, crmById } = await loadPackConversations(tenantId, activeId, opts);
  const selected =
    (activeId && conversations.find((item) => item.id === activeId)?.id) ||
    conversations[0]?.id ||
    null;
  const activePhone = selected ? conversations.find((item) => item.id === selected)?.phone ?? "" : "";
  const [messages, phoneContext] = await Promise.all([
    selected ? listInboxMessages(tenantId, selected) : Promise.resolve([] as InboxMessage[]),
    activePhone
      ? contextForActivePhone(activePhone, followups)
      : Promise.resolve({
          shown: [] as PhoneOrderChip[],
          extra: 0,
          followups: [] as PhoneFollowupChip[],
        }),
  ]);
  if (selected) await markConversationRead(tenantId, selected).catch(() => undefined);
  return {
    conversations: selected
      ? conversations.map((item) =>
          item.id === selected ? { ...item, unreadCount: 0 } : item,
        )
      : conversations,
    activeId: selected,
    messages,
    activeOrders: phoneContext.shown,
    activeOrderExtra: phoneContext.extra,
    activeFollowup: phoneContext.followups[0] ?? null,
    activeFollowups: phoneContext.followups,
    crmById,
    draft: null,
  };
}
