"use client";

import { startTransition } from "react";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import type { CreateInboxCrmSnoozeAdvanceHelpersInput } from "@/components/panel/use-inbox-crm-mutations-factory-meta-snooze-props";

const toForm = (entries: Record<string, string>) => { const fd = new FormData(); for (const [key, value] of Object.entries(entries)) fd.set(key, value); return fd; };

export function createInboxCrmSnoozeAdvanceHelpers({ active, activeFollowup, savingCrmMeta, movingCrmStage, crmMetaAction, crmStageAction, crmTriageAdvanceIntentRef }: CreateInboxCrmSnoozeAdvanceHelpersInput) {
  function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    const fd = toForm({ conversationId: active.id, followupId: activeFollowup.id, priority: activeFollowup.priority, assignedTo: activeFollowup.assignedTo, duePreset });
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => crmMetaAction(fd));
  }

  function advanceActiveCrmStage(stage?: FollowupStageId | null) {
    if (!active?.id || !activeFollowup || movingCrmStage) return;
    const next = stage ?? forwardFollowupStage(activeFollowup.stage);
    if (!next) return;
    const fd = toForm({ conversationId: active.id, followupId: activeFollowup.id, stage: next });
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => crmStageAction(fd));
  }

  return { snoozeActiveCrm, advanceActiveCrmStage };
}
