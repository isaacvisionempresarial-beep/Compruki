import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxBundle } from "@/lib/inbox-shared-state-types";

export function contextAfterSwitch(prev: InboxBundle, conversationId: string) {
  if (prev.activeId === conversationId) {
    const { activeOrders, activeOrderExtra, activeFollowup, activeFollowups, ordersForId } = prev;
    return { activeOrders, activeOrderExtra, activeFollowup, activeFollowups, ordersForId };
  }
  return {
    activeOrders: [] as import("@/lib/crm-contacts").PhoneOrderChip[],
    activeOrderExtra: 0,
    activeFollowup: null as PhoneFollowupChip | null,
    activeFollowups: [] as PhoneFollowupChip[],
    ordersForId: null as string | null,
  };
}
