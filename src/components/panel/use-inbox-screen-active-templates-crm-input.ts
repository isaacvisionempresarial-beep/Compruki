"use client";

import type { UseInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm";
import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";

export type BuildInboxScreenActiveTemplatesCrmInputArgs = {
  input: UseInboxScreenActiveThreadInput;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
};

export function buildInboxScreenActiveTemplatesCrmInput({
  input,
  active,
  activeFollowup,
}: BuildInboxScreenActiveTemplatesCrmInputArgs): UseInboxScreenActiveTemplatesCrmInput {
  return {
    templates: input.templates,
    active,
    activeId: input.activeId,
    activeFollowup,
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
  };
}
