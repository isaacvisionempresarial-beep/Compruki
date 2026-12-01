"use client";

import { useInboxCrm } from "@/components/panel/use-inbox-crm";
import { useInboxTemplateState } from "@/components/panel/use-inbox-template-state";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenActiveTemplatesCrmInput = {
  templates?: InboxTemplateOption[];
  active: InboxConversation | null;
  activeId: string | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  filter: FilterId;
  actorUserId: string;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: (formData: FormData) => void;
  crmMetaAction: (formData: FormData) => void;
  crmStageAction: (formData: FormData) => void;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmQueueAdvanceRef: MutableRefObject<
    (state: InboxActionState, mode: "resolve" | "triage") => void
  >;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
};

export function useInboxScreenActiveTemplatesCrm({
  templates = [],
  active,
  activeId,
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
}: UseInboxScreenActiveTemplatesCrmInput) {
  const {
    templateKey,
    setTemplateKey,
    templateVarValues,
    setTemplateVarValues,
    selectedTemplate,
    templatePositions,
    templateValuesJoined,
  } = useInboxTemplateState({
    templates,
    activeContactName: active?.contactName,
  });

  const {
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    markActiveCrmHigh,
  } = useInboxCrm({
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
  });

  return {
    templateKey,
    setTemplateKey,
    templateVarValues,
    setTemplateVarValues,
    selectedTemplate,
    templatePositions,
    templateValuesJoined,
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    markActiveCrmHigh,
  };
}