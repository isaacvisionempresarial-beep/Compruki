"use client";

import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";
import { createInboxCrmPriorityHelpers } from "@/components/panel/use-inbox-crm-mutations-factory-meta-priority";
import { createInboxCrmSnoozeAdvanceHelpers } from "@/components/panel/use-inbox-crm-mutations-factory-meta-snooze";

export function createInboxCrmMetaHelpers({
  active,
  activeFollowup,
  savingCrmMeta,
  movingCrmStage,
  crmMetaAction,
  crmStageAction,
  crmTriageAdvanceIntentRef,
}: Pick<
  CreateInboxCrmMutationsInput,
  | "active"
  | "activeFollowup"
  | "savingCrmMeta"
  | "movingCrmStage"
  | "crmMetaAction"
  | "crmStageAction"
  | "crmTriageAdvanceIntentRef"
>) {
  const { snoozeActiveCrm, advanceActiveCrmStage } = createInboxCrmSnoozeAdvanceHelpers({
    active,
    activeFollowup,
    savingCrmMeta,
    movingCrmStage,
    crmMetaAction,
    crmStageAction,
    crmTriageAdvanceIntentRef,
  });
  const { setActiveCrmPriority, markActiveCrmHigh } = createInboxCrmPriorityHelpers({
    active,
    activeFollowup,
    savingCrmMeta,
    crmMetaAction,
    crmTriageAdvanceIntentRef,
  });

  return {
    snoozeActiveCrm,
    advanceActiveCrmStage,
    setActiveCrmPriority,
    markActiveCrmHigh,
  };
}
