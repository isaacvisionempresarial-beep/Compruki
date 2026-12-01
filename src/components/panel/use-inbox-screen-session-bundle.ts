"use client";

import { useRef, useState } from "react";
import { useInboxBundleSync } from "@/components/panel/use-inbox-bundle-sync";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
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

export function useInboxScreenSessionBundle({
  actions,
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
  activeStampRef,
  prevActiveForStampRef,
  setMobilePane,
}: UseInboxScreenSessionBundleInput) {
  // Última acción gana: antes sendState “pegaba” el hilo y no dejaba cambiar de chat.
  const [bundle, setBundle] = useState<InboxBundle>({
    conversations: initialConversations,
    activeId: initialActiveId,
    messages: initialMessages,
    activeOrders: initialActiveOrders,
    activeOrderExtra: initialActiveOrderExtra,
    activeFollowup: initialActiveFollowup,
    activeFollowups:
      initialActiveFollowups.length > 0
        ? initialActiveFollowups
        : initialActiveFollowup
          ? [initialActiveFollowup]
          : [],
    crmById: initialCrmById,
    ordersForId: initialActiveId,
  });
  const [crmFocusId, setCrmFocusId] = useState<string | null>(
    initialActiveFollowup?.id ?? initialActiveFollowups[0]?.id ?? null,
  );
  const crmQueueAdvanceRef = useRef<(state: InboxActionState, mode: "resolve" | "triage") => void>(
    () => {},
  );
  const crmTriageAdvanceIntentRef = useRef(false);

  useInboxBundleSync({
    setBundle,
    setMobilePane,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    selectState: actions.selectState,
    sendState: actions.sendState,
    stageState: actions.stageState,
    assignState: actions.assignState,
    takeOverState: actions.takeOverState,
    followState: actions.followState,
    resolveFollowState: actions.resolveFollowState,
    crmStageState: actions.crmStageState,
    crmMetaState: actions.crmMetaState,
    crmNoteState: actions.crmNoteState,
    renameState: actions.renameState,
    openState: actions.openState,
    readState: actions.readState,
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    activeId: bundle.activeId,
    selectAction: actions.selectAction,
    activeStampRef,
    prevActiveForStampRef,
  });

  return {
    bundle,
    setBundle,
    crmFocusId,
    setCrmFocusId,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    conversations: bundle.conversations,
    activeId: bundle.activeId,
    messages: bundle.messages,
    crmById: bundle.crmById,
  };
}