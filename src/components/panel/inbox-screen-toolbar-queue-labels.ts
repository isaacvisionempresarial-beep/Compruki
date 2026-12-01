import { type InboxFilterId } from "@/lib/inbox-shared";

const crmSuffix = " (tecla [); te asigna si está libre";
const crmSuffixNext = " (tecla ]); te asigna si está libre";

export function inboxToolbarPrevTitle(
  filter: InboxFilterId,
  replyFilter: InboxFilterId,
  navIsCrm: boolean,
) {
  if (filter === "overdue") return `Anterior CRM vencido${crmSuffix}`;
  if (filter === "crmtoday") return `Anterior CRM de hoy${crmSuffix}`;
  if (filter === "crmhigh") return `Anterior CRM alta${crmSuffix}`;
  if (filter === "crmmine") return `Anterior CRM mío${crmSuffix}`;
  if (navIsCrm) return `Anterior seguimiento CRM${crmSuffix}`;
  if (replyFilter === "urgent") return `Anterior ventana <2 h${crmSuffix}`;
  if (replyFilter === "template") return `Anterior que necesita plantilla${crmSuffix}`;
  return `Anterior por responder${crmSuffix}`;
}

export function inboxToolbarNextTitle(
  filter: InboxFilterId,
  replyFilter: InboxFilterId,
  navIsCrm: boolean,
) {
  if (filter === "overdue") return `Siguiente CRM vencido${crmSuffixNext}`;
  if (filter === "crmtoday") return `Siguiente CRM de hoy${crmSuffixNext}`;
  if (filter === "crmhigh") return `Siguiente CRM alta${crmSuffixNext}`;
  if (filter === "crmmine") return `Siguiente CRM mío${crmSuffixNext}`;
  if (navIsCrm) return `Siguiente seguimiento CRM${crmSuffixNext}`;
  if (replyFilter === "urgent") return `Siguiente ventana <2 h${crmSuffixNext}`;
  if (replyFilter === "template") return `Siguiente que necesita plantilla${crmSuffixNext}`;
  return `Siguiente por responder${crmSuffixNext}`;
}

export function inboxToolbarNextLabel(filter: InboxFilterId, navIsCrm: boolean, replyFilter: InboxFilterId) {
  if (filter === "overdue") return "Sig. Venc.";
  if (filter === "crmtoday") return "Sig. Hoy";
  if (filter === "crmhigh") return "Sig. Alta";
  if (filter === "crmmine") return "Sig. Míos";
  if (navIsCrm) return "Sig. CRM";
  if (replyFilter === "urgent") return "Sig. <2h";
  if (replyFilter === "template") return "Sig. Plant.";
  return "Sig. Resp.";
}