"use client";

import { startTransition } from "react";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmPriorityHelpers({
  active,
  activeFollowup,
  savingCrmMeta,
  crmMetaAction,
  crmTriageAdvanceIntentRef,
}: Pick<
  CreateInboxCrmMutationsInput,
  "active" | "activeFollowup" | "savingCrmMeta" | "crmMetaAction" | "crmTriageAdvanceIntentRef"
>) {
  function setActiveCrmPriority(priority: "low" | "normal" | "high") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    if (activeFollowup.priority === priority) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("priority", priority);
    fd.set("assignedTo", activeFollowup.assignedTo);
    fd.set("dueAt", activeFollowup.dueAt || "");
    crmTriageAdvanceIntentRef.current = false;
    startTransition(() => {
      crmMetaAction(fd);
    });
  }

  function markActiveCrmHigh() {
    setActiveCrmPriority("high");
  }

  return { setActiveCrmPriority, markActiveCrmHigh };
}
