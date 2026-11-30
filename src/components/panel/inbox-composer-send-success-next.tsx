"use client";

import { inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

function nextReplyTitle(filter: InboxFilterId, navIsCrm: boolean) {
  if (filter === "overdue") return "Siguiente CRM vencido (tecla ])";
  if (filter === "crmtoday") return "Siguiente CRM de hoy (tecla ])";
  if (filter === "crmhigh") return "Siguiente CRM alta (tecla ])";
  if (filter === "crmmine") return "Siguiente CRM mío (tecla ])";
  if (navIsCrm) return "Siguiente seguimiento CRM (tecla ])";
  return "Abrir el siguiente de la cola (tecla ])";
}

function nextReplyLabel(filter: InboxFilterId, navIsCrm: boolean) {
  if (filter === "overdue") return "Sig. Venc.";
  if (filter === "crmtoday") return "Sig. Hoy";
  if (filter === "crmhigh") return "Sig. Alta";
  if (filter === "crmmine") return "Sig. Míos";
  if (navIsCrm) return "Sig. CRM";
  return "Sig. en cola";
}

export function InboxComposerSendSuccessNext({
  active,
  nextReply,
  filter,
  navIsCrm,
  openNextReply,
}: {
  active: InboxConversation;
  nextReply: InboxConversation | null;
  filter: InboxFilterId;
  navIsCrm: boolean;
  openNextReply: () => void;
}) {
  if (!nextReply || nextReply.id === active.id) return null;
  return (
    <button
      type="button"
      className={btnDark}
      title={nextReplyTitle(filter, navIsCrm)}
      onClick={openNextReply}
    >
      {nextReplyLabel(filter, navIsCrm)}
    </button>
  );
}