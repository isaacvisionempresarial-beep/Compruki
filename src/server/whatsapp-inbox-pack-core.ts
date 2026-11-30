import {
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  normalizeCrmPhone,
  openFollowupChipsForPhone,
  recentOrdersForPhone,
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import { listOrders } from "@/server/order-store";
import { listOpenFollowups } from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  getInboxConversation,
  listInboxConversations,
  listInboxConversationsByPhones,
  listInboxConversationsForPressure,
  listInboxMessages,
  mergeInboxConversationLists,
  type InboxPressureFilter,
} from "@/server/whatsapp-inbox";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox-core";
import { markConversationRead } from "@/server/whatsapp-inbox-mutate";
import type { InboxActionState } from "@/server/whatsapp-inbox-pack-types";

export async function contextForActivePhone(
  phone: string,
  followups: Parameters<typeof openFollowupChipsForPhone>[0],
) {
  if (normalizeCrmPhone(phone).length !== 10) {
    return {
      shown: [] as PhoneOrderChip[],
      extra: 0,
      followups: [] as PhoneFollowupChip[],
    };
  }
  const orders = await listOrders();
  const phoneOrders = recentOrdersForPhone(orders, phone);
  const chips = openFollowupChipsForPhone(followups, phone);
  return {
    shown: phoneOrders.shown,
    extra: phoneOrders.extra,
    followups: chips,
  };
}

export async function requireWhatsAppAccess() {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, "whatsapp_manage")) return null;
  return access;
}

export async function pack(
  tenantId: string,
  activeId: string | null,
  opts?: { pressureFilter?: InboxPressureFilter | null; actorUserId?: string },
): Promise<Omit<InboxActionState, "error" | "ok">> {
  const pressureFilter = opts?.pressureFilter ?? null;
  const actorUserId = opts?.actorUserId ?? "";
  const [recentConversations, followups, pressureRows] = await Promise.all([
    listInboxConversations(tenantId),
    listOpenFollowups(400).catch(() => []),
    pressureFilter
      ? listInboxConversationsForPressure(tenantId, pressureFilter, actorUserId, 80).catch(() => [])
      : Promise.resolve([] as InboxConversation[]),
  ]);
  const chipsByPhone = indexOpenFollowupChipsByPhone(followups);
  const missingPhones = missingCrmPhonesNotInList(
    chipsByPhone,
    recentConversations.map((item) => item.phone),
    80,
  );
  const pinnedConversations =
    missingPhones.length > 0
      ? await listInboxConversationsByPhones(tenantId, missingPhones).catch(() => [])
      : [];
  let conversations = mergeInboxConversationLists(
    mergeInboxConversationLists(recentConversations, pressureRows),
    pinnedConversations,
  );
  if (activeId && !conversations.some((item) => item.id === activeId)) {
    const orphan = await getInboxConversation(tenantId, activeId).catch(() => null);
    if (orphan) conversations = mergeInboxConversationLists([orphan], conversations);
  }
  const crmById: Record<string, PhoneFollowupChip> = {};
  for (const item of conversations) {
    const chip = chipsByPhone[normalizeCrmPhone(item.phone)];
    if (chip) crmById[item.id] = chip;
  }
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
    // Refleja el leído al instante (mark ocurre después del list).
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