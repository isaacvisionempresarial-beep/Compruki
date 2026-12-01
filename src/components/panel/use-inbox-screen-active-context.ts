"use client";

import { useMemo } from "react";
import { useInboxCrmFocus } from "@/components/panel/use-inbox-crm-focus";
import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type InboxBundle } from "@/lib/inbox-shared";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveContextInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  bundle: InboxBundle;
  crmFocusId: string | null;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
};

export function useInboxScreenActiveContext({
  conversations,
  activeId,
  bundle,
  crmFocusId,
  setCrmFocusId,
}: UseInboxScreenActiveContextInput) {
  const active = useMemo(
    () => conversations.find((item) => item.id === activeId) ?? null,
    [conversations, activeId],
  );
  const phoneKey = active ? normalizeCrmPhone(active.phone) || active.phone : "";
  const contextReady = Boolean(active && bundle.ordersForId === active.id);
  const shownOrders = contextReady ? bundle.activeOrders : [];
  const extraOrders = contextReady ? bundle.activeOrderExtra : 0;
  const openFollowups = contextReady ? bundle.activeFollowups : [];
  const activeFollowup = useMemo(() => {
    if (!contextReady || openFollowups.length === 0) return null;
    return openFollowups.find((item) => item.id === crmFocusId) ?? openFollowups[0] ?? null;
  }, [contextReady, openFollowups, crmFocusId]);

  const cycleCrmFollowup = useInboxCrmFocus({
    contextReady,
    openFollowups,
    activeFollowupId: activeFollowup?.id,
    crmFocusId,
    setCrmFocusId,
  });

  return {
    active,
    phoneKey,
    contextReady,
    shownOrders,
    extraOrders,
    openFollowups,
    activeFollowup,
    cycleCrmFollowup,
  };
}