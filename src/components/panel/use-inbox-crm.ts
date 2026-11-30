"use client";

import { startTransition, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { forwardFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { chipMatchesCrmFilter } from "@/lib/inbox-queues";
import {
  isCrmNavFilter,
  sortConversationsByCrm,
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

  crmQueueAdvanceRef.current = (state, mode) => {
    if (!state.ok) return;
    if (mode === "resolve") {
      if (state.activeFollowups.length > 0) {
        setCrmFocusId(state.activeFollowups[0]!.id);
        return;
      }
    } else {
      // Tras posponer/avanzar: solo salta si estamos en filtro CRM y el chat ya no califica.
      if (!isCrmNavFilter(filter)) return;
      const chip = state.activeId ? state.crmById[state.activeId] : undefined;
      if (chipMatchesCrmFilter(chip, filter, actorUserId)) return;
    }
    const prefer = isCrmNavFilter(filter) ? filter : "crm";
    let queue = sortConversationsByCrm(state.conversations, state.crmById);
    if (prefer === "overdue") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.overdue));
    } else if (prefer === "crmhigh") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.high));
    } else if (prefer === "crmmine") {
      queue = queue.filter((row) => state.crmById[row.id]?.assignedTo === actorUserId);
    } else if (prefer === "crmtoday") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.dueToday));
    }
    const next = queue.find((row) => row.id !== state.activeId) ?? null;
    if (!next) {
      // Si se acabó Venc./Hoy/Alta, sigue con el resto de CRM.
      if (prefer !== "crm") {
        const fallback = sortConversationsByCrm(state.conversations, state.crmById).find(
          (row) => row.id !== state.activeId,
        );
        if (fallback) {
          setQueueNotice(
            prefer === "overdue"
              ? "Fin de vencidos · siguiendo con CRM abiertos"
              : prefer === "crmtoday"
                ? "Fin de hoy · siguiendo con CRM abiertos"
                : prefer === "crmhigh"
                  ? "Fin de alta · siguiendo con CRM abiertos"
                  : prefer === "crmmine"
                    ? "Fin de míos · siguiendo con CRM abiertos"
                    : "Fin de esta cola · siguiendo con CRM abiertos",
          );
          openCrmQueue(fallback.id, "crm");
          return;
        }
      }
      setQueueNotice(
        prefer === "overdue"
          ? "No quedan CRM vencidos en la cola."
          : prefer === "crmtoday"
            ? "No quedan CRM de hoy en la cola."
            : prefer === "crmhigh"
              ? "No quedan CRM de alta en la cola."
              : prefer === "crmmine"
                ? "No quedan CRM míos en la cola."
                : "No quedan seguimientos CRM en la cola.",
      );
      return;
    }
    setQueueNotice(null);
    openCrmQueue(next.id, prefer);
  };

  return {
    createCrmHoy,
    createCrmTomorrow,
    snoozeActiveCrm,
    advanceActiveCrmStage,
    setActiveCrmPriority,
    markActiveCrmHigh,
  };
}
