"use client";

import { useMemo } from "react";
import { useInboxCrmFocus } from "@/components/panel/use-inbox-crm-focus";
import { normalizeCrmPhone } from "@/lib/crm-contacts";
import type { UseInboxScreenActiveContextInput } from "@/components/panel/use-inbox-screen-active-context-props";

export type { UseInboxScreenActiveContextInput } from "@/components/panel/use-inbox-screen-active-context-props";

export function useInboxScreenActiveContext({ conversations, activeId, bundle, crmFocusId, setCrmFocusId }: UseInboxScreenActiveContextInput) {
  const active = useMemo(() => conversations.find((item) => item.id === activeId) ?? null, [conversations, activeId]);
  const phoneKey = active ? normalizeCrmPhone(active.phone) || active.phone : "";
  const contextReady = Boolean(active && bundle.ordersForId === active.id);
  const shownOrders = contextReady ? bundle.activeOrders : []; const extraOrders = contextReady ? bundle.activeOrderExtra : 0;
  const openFollowups = contextReady ? bundle.activeFollowups : [];
  const activeFollowup = useMemo(() => (contextReady && openFollowups.length > 0 ? openFollowups.find((item) => item.id === crmFocusId) ?? openFollowups[0] ?? null : null), [contextReady, openFollowups, crmFocusId]);

  const cycleCrmFollowup = useInboxCrmFocus({ contextReady, openFollowups, activeFollowupId: activeFollowup?.id, crmFocusId, setCrmFocusId });

  return { active, phoneKey, contextReady, shownOrders, extraOrders, openFollowups, activeFollowup, cycleCrmFollowup };
}
