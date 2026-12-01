import { type InboxFilterId } from "@/lib/inbox-shared";

const [crmSuffix, crmSuffixNext] = [" (tecla [); te asigna si está libre", " (tecla ]); te asigna si está libre"];

function queueTitle(lead: string, suffix: string, filter: InboxFilterId, replyFilter: InboxFilterId, navIsCrm: boolean) {
  if (filter === "overdue") return `${lead} CRM vencido${suffix}`;
  if (filter === "crmtoday") return `${lead} CRM de hoy${suffix}`;
  if (filter === "crmhigh") return `${lead} CRM alta${suffix}`;
  if (filter === "crmmine") return `${lead} CRM mío${suffix}`;
  if (navIsCrm) return `${lead} seguimiento CRM${suffix}`;
  if (replyFilter === "urgent") return `${lead} ventana <2 h${suffix}`;
  if (replyFilter === "template") return `${lead} que necesita plantilla${suffix}`;
  return `${lead} por responder${suffix}`;
}

export function inboxToolbarPrevTitle(filter: InboxFilterId, replyFilter: InboxFilterId, navIsCrm: boolean) { return queueTitle("Anterior", crmSuffix, filter, replyFilter, navIsCrm); }

export function inboxToolbarNextTitle(filter: InboxFilterId, replyFilter: InboxFilterId, navIsCrm: boolean) { return queueTitle("Siguiente", crmSuffixNext, filter, replyFilter, navIsCrm); }

export { inboxToolbarNextLabel } from "@/components/panel/inbox-screen-toolbar-queue-next-label";
