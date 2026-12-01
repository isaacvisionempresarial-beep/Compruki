"use client";

import { useInboxBundleSync } from "@/components/panel/use-inbox-bundle-sync";
import { useInboxScreenSessionBundleState } from "@/components/panel/use-inbox-screen-session-bundle-state";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions";
import { inboxScreenSessionBundleSyncArgs } from "@/components/panel/use-inbox-screen-session-bundle-sync-args";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenSessionBundleInput = {
  actions: InboxScreenSessionActions;
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  activeStampRef: MutableRefObject<string>;
  prevActiveForStampRef: MutableRefObject<string | null>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
};

export function useInboxScreenSessionBundle(input: UseInboxScreenSessionBundleInput) {
  const state = useInboxScreenSessionBundleState({
    initialConversations: input.initialConversations,
    initialActiveId: input.initialActiveId,
    initialMessages: input.initialMessages,
    initialActiveOrders: input.initialActiveOrders ?? [],
    initialActiveOrderExtra: input.initialActiveOrderExtra ?? 0,
    initialActiveFollowup: input.initialActiveFollowup ?? null,
    initialActiveFollowups: input.initialActiveFollowups ?? [],
    initialCrmById: input.initialCrmById ?? {},
  });

  useInboxBundleSync(inboxScreenSessionBundleSyncArgs(input, state));

  return {
    ...state,
    conversations: state.bundle.conversations,
    activeId: state.bundle.activeId,
    messages: state.bundle.messages,
    crmById: state.bundle.crmById,
  };
}
