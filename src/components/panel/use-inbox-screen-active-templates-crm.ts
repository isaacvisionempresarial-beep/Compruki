"use client";

import { useInboxScreenActiveCrmActions } from "@/components/panel/use-inbox-screen-active-crm-actions";
import { useInboxScreenActiveTemplates } from "@/components/panel/use-inbox-screen-active-templates";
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

export function useInboxScreenActiveTemplatesCrm(input: UseInboxScreenActiveTemplatesCrmInput) {
  const templates = useInboxScreenActiveTemplates({
    templates: input.templates,
    activeContactName: input.active?.contactName,
  });

  const crmActions = useInboxScreenActiveCrmActions({
    activeId: input.activeId,
    active: input.active,
    activeFollowup: input.activeFollowup,
    messages: input.messages,
    filter: input.filter,
    actorUserId: input.actorUserId,
    following: input.following,
    savingCrmMeta: input.savingCrmMeta,
    movingCrmStage: input.movingCrmStage,
    followAction: input.followAction,
    crmMetaAction: input.crmMetaAction,
    crmStageAction: input.crmStageAction,
    crmTriageAdvanceIntentRef: input.crmTriageAdvanceIntentRef,
    crmQueueAdvanceRef: input.crmQueueAdvanceRef,
    setCrmFocusId: input.setCrmFocusId,
    setQueueNotice: input.setQueueNotice,
    openCrmQueue: input.openCrmQueue,
  });

  return { ...templates, ...crmActions };
}