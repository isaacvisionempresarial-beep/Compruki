import { sortConversationsByCrm, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import { crmQueueExhaustedNotice, crmQueueFallbackNotice } from "@/components/panel/inbox-crm-queue-advance-notices";
import type { InboxCrmQueueAdvanceDeps } from "@/components/panel/inbox-crm-queue-advance-props";

/** Sin siguiente en la cola CRM: abre el primer chat con CRM o avisa que se agotó. */
export function advanceCrmQueueEmpty(state: InboxActionState, prefer: InboxFilterId, { setQueueNotice, openCrmQueue }: Pick<InboxCrmQueueAdvanceDeps, "setQueueNotice" | "openCrmQueue">) {
  const fallback = prefer !== "crm" ? sortConversationsByCrm(state.conversations, state.crmById).find((row) => row.id !== state.activeId) : undefined;
  if (fallback) { setQueueNotice(crmQueueFallbackNotice(prefer)); openCrmQueue(fallback.id, "crm"); return; }
  setQueueNotice(crmQueueExhaustedNotice(prefer)); }
