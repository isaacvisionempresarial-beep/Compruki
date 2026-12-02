"use client";

import { startTransition } from "react";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmPriorityHelpers({ active, activeFollowup, savingCrmMeta, crmMetaAction, crmTriageAdvanceIntentRef }: Pick<CreateInboxCrmMutationsInput, "active" | "activeFollowup" | "savingCrmMeta" | "crmMetaAction" | "crmTriageAdvanceIntentRef">) {
  function setActiveCrmPriority(priority: "low" | "normal" | "high") {
    if (!active?.id || !activeFollowup || savingCrmMeta || activeFollowup.priority === priority) return;
    const fd = new FormData();
    Object.entries({ conversationId: active.id, followupId: activeFollowup.id, priority, assignedTo: activeFollowup.assignedTo, dueAt: activeFollowup.dueAt || "" }).forEach(([key, value]) => fd.set(key, value));
    crmTriageAdvanceIntentRef.current = false;
    startTransition(() => crmMetaAction(fd));
  }

  return { setActiveCrmPriority, markActiveCrmHigh: () => setActiveCrmPriority("high") };
}
