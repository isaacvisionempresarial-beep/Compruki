"use client";

import { startTransition } from "react";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmSnoozeHelper({
  active,
  activeFollowup,
  savingCrmMeta,
  crmMetaAction,
  crmTriageAdvanceIntentRef,
}: Pick<
  CreateInboxCrmMutationsInput,
  "active" | "activeFollowup" | "savingCrmMeta" | "crmMetaAction" | "crmTriageAdvanceIntentRef"
>) {
  return function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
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
  };
}
