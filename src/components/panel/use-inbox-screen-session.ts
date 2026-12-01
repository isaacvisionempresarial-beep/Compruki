"use client";

import { useEffect, useRef, useState } from "react";
import { useInboxActions } from "@/components/panel/use-inbox-actions";
import { useInboxBundleSync } from "@/components/panel/use-inbox-bundle-sync";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import { type InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import {
  type InboxBundle,
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";

export type UseInboxScreenSessionInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  initialFilter?: FilterId;
};

export function useInboxScreenSession({
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
  initialFilter = "all",
}: UseInboxScreenSessionInput) {
  const {
    selectState,
    selectAction,
    sendState,
    sendAction,
    sending,
    stageState,
    stageAction,
    staging,
    assignState,
    assignAction,
    assigning,
    takeOverState,
    takeOverAction,
    takingOver,
    followState,
    followAction,
    following,
    openState,
    openAction,
    opening,
    readState,
    readAction,
    markingRead,
    renameState,
    renameAction,
    renaming,
    typingAction,
    draftState,
    draftAction,
    drafting,
    resolveFollowState,
    resolveFollowAction,
    resolvingFollow,
    crmStageState,
    crmStageAction,
    movingCrmStage,
    crmMetaState,
    crmMetaAction,
    savingCrmMeta,
    crmNoteState,
    crmNoteAction,
    savingCrmNote,
  } = useInboxActions();
  const [filter, setFilter] = useState<FilterId>(initialFilter);
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const panelQuery = usePanelQuery();
  const [query, setQuery] = useState("");
  useEffect(() => {
    setQuery(panelQuery);
  }, [panelQuery]);
  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  /** En móvil: lista o hilo a pantalla completa (en lg se ven ambos). */
  const [mobilePane, setMobilePane] = useState<"list" | "thread">(
    initialActiveId ? "thread" : "list",
  );
  const [queueNotice, setQueueNotice] = useState<string | null>(null);
  const [brokenMediaIds, setBrokenMediaIds] = useState<Record<string, true>>({});
  const activeStampRef = useRef("");
  const prevActiveForStampRef = useRef<string | null>(null);
  const openFromNoticeRef = useRef<(conversationId: string) => void>(() => undefined);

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
    activeId: bundle.activeId,
    selectAction,
    activeStampRef,
    prevActiveForStampRef,
  });

  const conversations = bundle.conversations;
  const activeId = bundle.activeId;
  const messages = bundle.messages;
  const crmById = bundle.crmById;

  return {
    actions: {
      selectState,
      selectAction,
      sendState,
      sendAction,
      sending,
      stageState,
      stageAction,
      staging,
      assignState,
      assignAction,
      assigning,
      takeOverState,
      takeOverAction,
      takingOver,
      followState,
      followAction,
      following,
      openState,
      openAction,
      opening,
      readState,
      readAction,
      markingRead,
      renameState,
      renameAction,
      renaming,
      typingAction,
      draftState,
      draftAction,
      drafting,
      resolveFollowState,
      resolveFollowAction,
      resolvingFollow,
      crmStageState,
      crmStageAction,
      movingCrmStage,
      crmMetaState,
      crmMetaAction,
      savingCrmMeta,
      crmNoteState,
      crmNoteAction,
      savingCrmNote,
    },
    filter,
    setFilter,
    stageFilter,
    setStageFilter,
    panelQuery,
    query,
    setQuery,
    phoneCopied,
    setPhoneCopied,
    copiedMsgId,
    setCopiedMsgId,
    mobilePane,
    setMobilePane,
    queueNotice,
    setQueueNotice,
    brokenMediaIds,
    setBrokenMediaIds,
    activeStampRef,
    prevActiveForStampRef,
    openFromNoticeRef,
    bundle,
    setBundle,
    crmFocusId,
    setCrmFocusId,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
    conversations,
    activeId,
    messages,
    crmById,
  };
}