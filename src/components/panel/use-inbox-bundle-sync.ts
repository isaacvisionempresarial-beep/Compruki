"use client";

import {
  startTransition,
  useEffect,
  type Dispatch,
  type MutableRefObject,
  type SetStateAction,
} from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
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
  useEffect(() => {
    if (!selectState.activeId && !selectState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, selectState, "always"));
  }, [selectState, setBundle]);

  useEffect(() => {
    if (!sendState.activeId && !sendState.ok && !sendState.error) return;
    setBundle((prev) => bundleFromAction(prev, sendState, "keep"));
  }, [sendState, setBundle]);

  useEffect(() => {
    if (!stageState.activeId && !stageState.ok && !stageState.error) return;
    setBundle((prev) => bundleFromAction(prev, stageState, "keep"));
  }, [stageState, setBundle]);

  useEffect(() => {
    if (!assignState.activeId && !assignState.ok && !assignState.error) return;
    setBundle((prev) => bundleFromAction(prev, assignState, "keep"));
  }, [assignState, setBundle]);

  useEffect(() => {
    if (!takeOverState.activeId && !takeOverState.ok && !takeOverState.error) return;
    setBundle((prev) => bundleFromAction(prev, takeOverState, "keep"));
  }, [takeOverState, setBundle]);

  useEffect(() => {
    if (!followState.activeId && !followState.ok && !followState.error) return;
    setBundle((prev) => bundleFromAction(prev, followState, "keep"));
  }, [followState, setBundle]);

  useEffect(() => {
    if (!resolveFollowState.activeId && !resolveFollowState.ok && !resolveFollowState.error) return;
    setBundle((prev) => bundleFromAction(prev, resolveFollowState, "keep"));
    if (resolveFollowState.ok) {
      crmQueueAdvanceRef.current(resolveFollowState, "resolve");
    }
  }, [resolveFollowState, setBundle, crmQueueAdvanceRef]);

  useEffect(() => {
    if (!crmStageState.activeId && !crmStageState.ok && !crmStageState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmStageState, "keep"));
    if (crmStageState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmStageState, "triage");
    } else if (crmStageState.ok || crmStageState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmStageState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useEffect(() => {
    if (!crmMetaState.activeId && !crmMetaState.ok && !crmMetaState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmMetaState, "keep"));
    if (crmMetaState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmMetaState, "triage");
    } else if (crmMetaState.ok || crmMetaState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmMetaState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useEffect(() => {
    if (!crmNoteState.activeId && !crmNoteState.ok && !crmNoteState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmNoteState, "keep"));
  }, [crmNoteState, setBundle]);

  useEffect(() => {
    if (!renameState.activeId && !renameState.ok && !renameState.error) return;
    setBundle((prev) => bundleFromAction(prev, renameState, "keep"));
  }, [renameState, setBundle]);

  useEffect(() => {
    if (!openState.activeId && !openState.ok && !openState.error) return;
    setBundle((prev) => bundleFromAction(prev, openState, "always"));
    if (openState.activeId) setMobilePane("thread");
  }, [openState, setBundle, setMobilePane]);

  useEffect(() => {
    if (!readState.ok && !readState.error && !readState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, readState, "keep"));
  }, [readState, setBundle]);

  useEffect(() => {
    setBundle((prev) => {
      const nextActive = prev.activeId || initialActiveId;
      const serverHasActive =
        Boolean(nextActive) &&
        (nextActive === initialActiveId ||
          initialConversations.some((item) => item.id === nextActive));
      const useServerThread = Boolean(serverHasActive && nextActive === initialActiveId);
      const keepLocal = !useServerThread && prev.activeId === nextActive;
      return {
        conversations: initialConversations,
        activeId: nextActive,
        messages: useServerThread ? initialMessages : keepLocal ? prev.messages : initialMessages,
        activeOrders: useServerThread ? initialActiveOrders : keepLocal ? prev.activeOrders : initialActiveOrders,
        activeOrderExtra: useServerThread
          ? initialActiveOrderExtra
          : keepLocal
            ? prev.activeOrderExtra
            : initialActiveOrderExtra,
        activeFollowup: useServerThread
          ? initialActiveFollowup
          : keepLocal
            ? prev.activeFollowup
            : initialActiveFollowup,
        activeFollowups: useServerThread
          ? initialActiveFollowups.length > 0
            ? initialActiveFollowups
            : initialActiveFollowup
              ? [initialActiveFollowup]
              : []
          : keepLocal
            ? prev.activeFollowups
            : initialActiveFollowups.length > 0
              ? initialActiveFollowups
              : initialActiveFollowup
                ? [initialActiveFollowup]
                : [],
        crmById: initialCrmById,
        ordersForId: useServerThread ? initialActiveId : keepLocal ? prev.ordersForId : initialActiveId,
      };
    });
  }, [
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    setBundle,
  ]);

  useEffect(() => {
    const currentId = activeId;
    if (!currentId) return;
    if (prevActiveForStampRef.current !== currentId) {
      prevActiveForStampRef.current = currentId;
      activeStampRef.current = "";
    }
    const row = initialConversations.find((item) => item.id === currentId);
    if (!row) return;
    const stamp = `${row.id}|${row.lastMessageAt}|${row.lastMessagePreview}|${row.unreadCount}`;
    if (!activeStampRef.current) {
      activeStampRef.current = stamp;
      return;
    }
    if (stamp === activeStampRef.current) return;
    activeStampRef.current = stamp;
    const fd = new FormData();
    fd.set("conversationId", currentId);
    startTransition(() => {
      selectAction(fd);
    });
  }, [initialConversations, activeId, selectAction, activeStampRef, prevActiveForStampRef]);
}
