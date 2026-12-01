"use client";

import { useInboxBundleSync } from "@/components/panel/use-inbox-bundle-sync";
import { useInboxScreenSessionBundleState } from "@/components/panel/use-inbox-screen-session-bundle-state";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions";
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

  useInboxBundleSync({
    setBundle: state.setBundle,
    setMobilePane: input.setMobilePane,
    crmQueueAdvanceRef: state.crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef: state.crmTriageAdvanceIntentRef,
    selectState: input.actions.selectState,
    sendState: input.actions.sendState,
    stageState: input.actions.stageState,
    assignState: input.actions.assignState,
    takeOverState: input.actions.takeOverState,
    followState: input.actions.followState,
    resolveFollowState: input.actions.resolveFollowState,
    crmStageState: input.actions.crmStageState,
    crmMetaState: input.actions.crmMetaState,
    crmNoteState: input.actions.crmNoteState,
    renameState: input.actions.renameState,
    openState: input.actions.openState,
    readState: input.actions.readState,
    initialConversations: input.initialConversations,
    initialMessages: input.initialMessages,
    initialActiveId: input.initialActiveId,
    initialActiveOrders: input.initialActiveOrders ?? [],
    initialActiveOrderExtra: input.initialActiveOrderExtra ?? 0,
    initialActiveFollowup: input.initialActiveFollowup ?? null,
    initialActiveFollowups: input.initialActiveFollowups ?? [],
    initialCrmById: input.initialCrmById ?? {},
    activeId: state.bundle.activeId,
    selectAction: input.actions.selectAction,
    activeStampRef: input.activeStampRef,
    prevActiveForStampRef: input.prevActiveForStampRef,
  });

  return {
    ...state,
    conversations: state.bundle.conversations,
    activeId: state.bundle.activeId,
    messages: state.bundle.messages,
    crmById: state.bundle.crmById,
  };
}