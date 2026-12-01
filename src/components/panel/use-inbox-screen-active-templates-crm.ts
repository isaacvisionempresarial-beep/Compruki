"use client";

import { useInboxScreenActiveCrmActions } from "@/components/panel/use-inbox-screen-active-crm-actions";
import { useInboxScreenActiveTemplates } from "@/components/panel/use-inbox-screen-active-templates";
import type { UseInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-props";

export type { UseInboxScreenActiveTemplatesCrmInput } from "@/components/panel/use-inbox-screen-active-templates-crm-props";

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