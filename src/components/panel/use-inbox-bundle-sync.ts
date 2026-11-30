"use client";

import {
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import { useInboxBundleActionSync } from "@/components/panel/use-inbox-bundle-action-sync";
import { useInboxBundleReconcile } from "@/components/panel/use-inbox-bundle-reconcile";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type SelectAction = (payload: FormData) => void;

/** Sincroniza el bundle local con cada acción de servidor + poll del hilo activo. */
export function useInboxBundleSync({
  setBundle,
  setMobilePane,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  selectState,
  sendState,
  stageState,
  assignState,
  takeOverState,
  followState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
  renameState,
  openState,
  readState,
  initialConversations,
  initialMessages,
  initialActiveId,
  initialActiveOrders,
  initialActiveOrderExtra,
  initialActiveFollowup,
  initialActiveFollowups,
  initialCrmById,
  activeId,
  selectAction,
  activeStampRef,
  prevActiveForStampRef,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  selectState: InboxActionState;
  sendState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  renameState: InboxActionState;
  openState: InboxActionState;
  readState: InboxActionState;
  initialConversations: InboxConversation[];
  initialMessages: InboxMessage[];
  initialActiveId: string | null;
  initialActiveOrders: PhoneOrderChip[];
  initialActiveOrderExtra: number;
  initialActiveFollowup: PhoneFollowupChip | null;
  initialActiveFollowups: PhoneFollowupChip[];
  initialCrmById: Record<string, PhoneFollowupChip>;
  activeId: string | null;
  selectAction: SelectAction;
  activeStampRef: MutableRefObject<string>;
  prevActiveForStampRef: MutableRefObject<string | null>;
}) {
  useInboxBundleActionSync({
    setBundle,
    setMobilePane,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    selectState,
    sendState,
    stageState,
    assignState,
    takeOverState,
    followState,
    resolveFollowState,
    crmStageState,
    crmMetaState,
    crmNoteState,
    renameState,
    openState,
    readState,
  });

  useInboxBundleReconcile({
    setBundle,
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    activeId,
    selectAction,
    activeStampRef,
    prevActiveForStampRef,
  });
}