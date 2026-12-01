"use client";

import { startTransition } from "react";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";
import { createInboxCrmPriorityHelpers } from "@/components/panel/use-inbox-crm-mutations-factory-meta-priority";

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
  function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("priority", activeFollowup.priority);
    fd.set("assignedTo", activeFollowup.assignedTo);
    fd.set("duePreset", duePreset);
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => {
      crmMetaAction(fd);
    });
  }

  function advanceActiveCrmStage(stage?: FollowupStageId | null) {
    if (!active?.id || !activeFollowup || movingCrmStage) return;
    const next = stage ?? forwardFollowupStage(activeFollowup.stage);
    if (!next) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("stage", next);
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => {
      crmStageAction(fd);
    });
  }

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
