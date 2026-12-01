"use client";

import { type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { createInboxCrmQueueAdvance } from "@/components/panel/inbox-crm-queue-advance";
import { createInboxCrmMutations } from "@/components/panel/use-inbox-crm-mutations";
import {
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type FormAction = (payload: FormData) => void;

/** Acciones CRM del hilo activo + avance de cola tras resolver/posponer. */
export function useInboxCrm({
  activeId,
  active,
  activeFollowup,
  messages,
  filter,
  actorUserId,
  following,
  savingCrmMeta,
  movingCrmStage,
  followAction,
  crmMetaAction,
  crmStageAction,
  crmTriageAdvanceIntentRef,
  crmQueueAdvanceRef,
  setCrmFocusId,
  setQueueNotice,
  openCrmQueue,
}: {
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  filter: FilterId;
  actorUserId: string;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: FormAction;
  crmMetaAction: FormAction;
  crmStageAction: FormAction;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
}) {
  const mutations = createInboxCrmMutations({
    activeId,
    active,
    activeFollowup,
    messages,
    following,
    savingCrmMeta,
    movingCrmStage,
    followAction,
    crmMetaAction,
    crmStageAction,
    crmTriageAdvanceIntentRef,
  });

  crmQueueAdvanceRef.current = createInboxCrmQueueAdvance({
    filter,
    actorUserId,
    setCrmFocusId: (id) => setCrmFocusId(id),
    setQueueNotice,
    openCrmQueue,
  });

  return mutations;
}