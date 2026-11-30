import { chipMatchesCrmFilter } from "@/lib/inbox-queues";
import {
  isCrmNavFilter,
  sortConversationsByCrm,
  type InboxFilterId as FilterId,
} from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type QueueAdvanceDeps = {
  filter: FilterId;
  actorUserId: string;
  setCrmFocusId: (id: string) => void;
  setQueueNotice: (message: string | null) => void;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
};

/** Avance automático de cola CRM tras resolver o posponer seguimiento. */
export function createInboxCrmQueueAdvance({
  filter,
  actorUserId,
  setCrmFocusId,
  setQueueNotice,
  openCrmQueue,
}: QueueAdvanceDeps) {
  return (state: InboxActionState, mode: "resolve" | "triage") => {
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
}