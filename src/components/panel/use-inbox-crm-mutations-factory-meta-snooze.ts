"use client";

import { startTransition } from "react";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import type { CreateInboxCrmSnoozeAdvanceHelpersInput } from "@/components/panel/use-inbox-crm-mutations-factory-meta-snooze-props";

const dispatch = (intentRef: { current: boolean }, action: (fd: FormData) => void, entries: Record<string, string>) => { const fd = new FormData(); for (const [key, value] of Object.entries(entries)) fd.set(key, value); intentRef.current = true; startTransition(() => action(fd)); };

export function createInboxCrmSnoozeAdvanceHelpers({ active, activeFollowup, savingCrmMeta, movingCrmStage, crmMetaAction, crmStageAction, crmTriageAdvanceIntentRef }: CreateInboxCrmSnoozeAdvanceHelpersInput) {
  function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    dispatch(crmTriageAdvanceIntentRef, crmMetaAction, { conversationId: active.id, followupId: activeFollowup.id, priority: activeFollowup.priority, assignedTo: activeFollowup.assignedTo, duePreset });
  }

  function advanceActiveCrmStage(stage?: FollowupStageId | null) {
    if (!active?.id || !activeFollowup || movingCrmStage) return;
    const next = stage ?? forwardFollowupStage(activeFollowup.stage);
    if (next) dispatch(crmTriageAdvanceIntentRef, crmStageAction, { conversationId: active.id, followupId: activeFollowup.id, stage: next });
  }

  return { snoozeActiveCrm, advanceActiveCrmStage };
}
