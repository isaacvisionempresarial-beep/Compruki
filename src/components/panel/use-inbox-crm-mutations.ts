"use client";

import { startTransition } from "react";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";

type FormAction = (payload: FormData) => void;

export function noteFromLastInbound(messages: InboxMessage[]) {
  const inbound = [...messages]
    .reverse()
    .find((msg) => msg.direction === "inbound" && msg.body.trim());
  const raw = (inbound?.body || "").trim().replace(/\s+/g, " ");
  if (raw.length >= 4) return raw.slice(0, 400);
  return "Seguimiento tras respuesta por WhatsApp";
}

export function createInboxCrmMutations({
  activeId,
  active,
  activeFollowup,
  messages,
  following,
  savingCrmMeta,
  movingCrmStage,
  followAction,
  crmMetaAction,
  crmStageAction,
  crmTriageAdvanceIntentRef,
}: {
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: FormAction;
  crmMetaAction: FormAction;
  crmStageAction: FormAction;
  crmTriageAdvanceIntentRef: { current: boolean };
}) {
  function createCrmFollowup(duePreset: "today" | "tomorrow") {
    if (!activeId || following) return;
    const fd = new FormData();
    fd.set("conversationId", activeId);
    fd.set("note", noteFromLastInbound(messages));
    fd.set("priority", "normal");
    fd.set("assignSelf", "1");
    fd.set("duePreset", duePreset);
    startTransition(() => {
      followAction(fd);
    });
  }

  function createCrmHoy() {
    createCrmFollowup("today");
  }

  function createCrmTomorrow() {
    createCrmFollowup("tomorrow");
  }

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

  return {
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    setActiveCrmPriority,
    markActiveCrmHigh,
  };
}