import { type InboxFilterId } from "@/lib/inbox-shared";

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