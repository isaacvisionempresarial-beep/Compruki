import type { InboxFilterId } from "@/lib/inbox-shared";

export function nextReplyTitle(filter: InboxFilterId, navIsCrm: boolean) {
  if (filter === "overdue") return "Siguiente CRM vencido (tecla ])";
  if (filter === "crmtoday") return "Siguiente CRM de hoy (tecla ])";
  if (filter === "crmhigh") return "Siguiente CRM alta (tecla ])";
  if (filter === "crmmine") return "Siguiente CRM mío (tecla ])";
  if (navIsCrm) return "Siguiente seguimiento CRM (tecla ])";
  return "Abrir el siguiente de la cola (tecla ])";
}

export function nextReplyLabel(filter: InboxFilterId, navIsCrm: boolean) {
  if (filter === "overdue") return "Sig. Venc.";
  if (filter === "crmtoday") return "Sig. Hoy";
  if (filter === "crmhigh") return "Sig. Alta";
  if (filter === "crmmine") return "Sig. Míos";
  if (navIsCrm) return "Sig. CRM";
  return "Sig. en cola";
}
