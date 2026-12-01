import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxBundle } from "@/lib/inbox-shared";
import type { UseInboxScreenSessionBundleStateInput } from "@/components/panel/use-inbox-screen-session-bundle-state-props";

export function buildInitialInboxBundle({
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
}: UseInboxScreenSessionBundleStateInput): InboxBundle {
  const followupsFallback =
    initialActiveFollowups.length > 0
      ? initialActiveFollowups
      : initialActiveFollowup
        ? [initialActiveFollowup]
        : [];
  return {
    conversations: initialConversations,
    activeId: initialActiveId,
    messages: initialMessages,
    activeOrders: initialActiveOrders,
    activeOrderExtra: initialActiveOrderExtra,
    activeFollowup: initialActiveFollowup,
    activeFollowups: followupsFallback,
    crmById: initialCrmById,
    ordersForId: initialActiveId,
  };
}

export function initialInboxCrmFocusId(
  initialActiveFollowup: PhoneFollowupChip | null,
  initialActiveFollowups: PhoneFollowupChip[],
) {
  return initialActiveFollowup?.id ?? initialActiveFollowups[0]?.id ?? null;
}