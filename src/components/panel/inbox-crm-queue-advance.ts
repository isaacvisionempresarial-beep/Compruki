import { chipMatchesCrmFilter } from "@/lib/inbox-queues";
import { isCrmNavFilter, sortConversationsByCrm } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import { filterCrmAdvanceQueue } from "@/components/panel/inbox-crm-queue-advance-filter";
import {
  crmQueueExhaustedNotice,
  crmQueueFallbackNotice,
} from "@/components/panel/inbox-crm-queue-advance-notices";
import type { InboxCrmQueueAdvanceDeps } from "@/components/panel/inbox-crm-queue-advance-props";

/** Avance automático de cola CRM tras resolver o posponer seguimiento. */
export function createInboxCrmQueueAdvance({
  filter,
  actorUserId,
  setCrmFocusId,
  setQueueNotice,
  openCrmQueue,
}: InboxCrmQueueAdvanceDeps) {
  return (state: InboxActionState, mode: "resolve" | "triage") => {
    if (!state.ok) return;
    if (mode === "resolve") {
      if (state.activeFollowups.length > 0) {
        setCrmFocusId(state.activeFollowups[0]!.id);
        return;
      }
    } else {
      if (!isCrmNavFilter(filter)) return;
      const chip = state.activeId ? state.crmById[state.activeId] : undefined;
      if (chipMatchesCrmFilter(chip, filter, actorUserId)) return;
    }
    const prefer = isCrmNavFilter(filter) ? filter : "crm";
    const next = filterCrmAdvanceQueue(state, prefer, actorUserId).find((row) => row.id !== state.activeId) ?? null;
    if (!next) {
      if (prefer !== "crm") {
        const fallback = sortConversationsByCrm(state.conversations, state.crmById).find(
          (row) => row.id !== state.activeId,
        );
        if (fallback) {
          setQueueNotice(crmQueueFallbackNotice(prefer));
          openCrmQueue(fallback.id, "crm");
          return;
        }
      }
      setQueueNotice(crmQueueExhaustedNotice(prefer));
      return;
    }
    setQueueNotice(null);
    openCrmQueue(next.id, prefer);
  };
}