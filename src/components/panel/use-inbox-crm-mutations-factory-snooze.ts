"use client";

import { startTransition } from "react";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmSnoozeHelper({ active, activeFollowup, savingCrmMeta, crmMetaAction, crmTriageAdvanceIntentRef }: Pick<CreateInboxCrmMutationsInput, "active" | "activeFollowup" | "savingCrmMeta" | "crmMetaAction" | "crmTriageAdvanceIntentRef">) {
  return function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    const fd = new FormData();
    Object.entries({ conversationId: active.id, followupId: activeFollowup.id, priority: activeFollowup.priority, assignedTo: activeFollowup.assignedTo, duePreset }).forEach(([key, value]) => fd.set(key, value));
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => { crmMetaAction(fd); });
  };
}
