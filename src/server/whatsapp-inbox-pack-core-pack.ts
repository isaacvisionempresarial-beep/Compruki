import { markConversationRead } from "@/server/whatsapp-inbox-mutate";
import type { InboxActionState } from "@/server/whatsapp-inbox-pack-types";
import { loadPackConversations } from "@/server/whatsapp-inbox-pack-core-pack-load";
import { loadSelectedPackContext } from "@/server/whatsapp-inbox-pack-core-pack-context";

export async function pack(tenantId: string, activeId: string | null, opts?: Parameters<typeof loadPackConversations>[2]): Promise<Omit<InboxActionState, "error" | "ok">> {
  const { conversations, followups, crmById } = await loadPackConversations(tenantId, activeId, opts);
  const active = conversations.find((item) => item.id === activeId) ?? conversations[0], selected = active?.id || null, activePhone = active?.phone ?? "";
  const [messages, phoneContext] = await loadSelectedPackContext(tenantId, selected, activePhone, followups);
  if (selected) await markConversationRead(tenantId, selected).catch(() => undefined);
  return {
    conversations: selected ? conversations.map((item) => (item.id === selected ? { ...item, unreadCount: 0 } : item)) : conversations, activeId: selected, messages,
    activeOrders: phoneContext.shown, activeOrderExtra: phoneContext.extra, activeFollowup: phoneContext.followups[0] ?? null, activeFollowups: phoneContext.followups, crmById, draft: null,
  };
}
