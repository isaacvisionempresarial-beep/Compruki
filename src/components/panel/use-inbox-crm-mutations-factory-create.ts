"use client";

import { startTransition } from "react";
import { noteFromLastInbound } from "@/components/panel/use-inbox-crm-mutations-note";
import type { CreateInboxCrmMutationsInput } from "@/components/panel/use-inbox-crm-mutations-factory-types";

export function createInboxCrmFollowupHelpers({ activeId, messages, following, followAction }: Pick<CreateInboxCrmMutationsInput, "activeId" | "messages" | "following" | "followAction">) {
  function createCrmFollowup(duePreset: "today" | "tomorrow") {
    if (!activeId || following) return;
    const fd = new FormData(); Object.entries({ conversationId: activeId, note: noteFromLastInbound(messages), priority: "normal", assignSelf: "1", duePreset }).forEach(([key, value]) => fd.set(key, value));
    startTransition(() => { followAction(fd); });
  }

  function createCrmHoy() { createCrmFollowup("today"); }
  function createCrmTomorrow() { createCrmFollowup("tomorrow"); }

  return { createCrmHoy, createCrmTomorrow };
}
