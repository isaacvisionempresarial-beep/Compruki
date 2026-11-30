"use client";

import { startTransition, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { createInboxCrmQueueAdvance } from "@/components/panel/inbox-crm-queue-advance";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import {
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type FormAction = (payload: FormData) => void;

/** Acciones CRM del hilo activo + avance de cola tras resolver/posponer. */
export function useInboxCrm({
  activeId,
  active,
  activeFollowup,
  messages,
  filter,
  actorUserId,
  following,
  savingCrmMeta,
  movingCrmStage,
  followAction,
  crmMetaAction,
  crmStageAction,
  crmTriageAdvanceIntentRef,
  crmQueueAdvanceRef,
  setCrmFocusId,
  setQueueNotice,
  openCrmQueue,
}: {
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  filter: FilterId;
  actorUserId: string;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: FormAction;
  crmMetaAction: FormAction;
  crmStageAction: FormAction;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
}) {
  function noteFromLastInbound() {
    const inbound = [...messages]
      .reverse()
      .find((msg) => msg.direction === "inbound" && msg.body.trim());
    const raw = (inbound?.body || "").trim().replace(/\s+/g, " ");
    if (raw.length >= 4) return raw.slice(0, 400);
    return "Seguimiento tras respuesta por WhatsApp";
  }

  function createCrmFollowup(duePreset: "today" | "tomorrow") {
    if (!activeId || following) return;
    const fd = new FormData();
    fd.set("conversationId", activeId);
    fd.set("note", noteFromLastInbound());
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

  crmQueueAdvanceRef.current = createInboxCrmQueueAdvance({
    filter,
    actorUserId,
    setCrmFocusId: (id) => setCrmFocusId(id),
    setQueueNotice,
    openCrmQueue,
  });

  return {
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    setActiveCrmPriority,
    markActiveCrmHigh,
  };
}
