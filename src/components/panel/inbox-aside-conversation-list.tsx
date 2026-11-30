"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxAsideListItem } from "@/components/panel/inbox-aside-list-item";

export function InboxAsideConversationList({
  visible,
  conversations,
  crmById,
  activeId,
  nowTick,
  openConversation,
  assigneeName,
}: {
  visible: InboxConversation[];
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  activeId: string | null;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
}) {
  return (
    <ul className="min-h-0 flex-1 overflow-y-auto">
      {visible.length === 0 ? (
        <li className="px-2.5 py-3 text-[11px] text-muted">
          {conversations.length === 0 ? "Sin chats." : "Nada con esa búsqueda/filtro."}
        </li>
      ) : (
        visible.map((item) => (
          <InboxAsideListItem
            key={item.id}
            item={item}
            activeId={activeId}
            crmChip={crmById[item.id]}
            nowTick={nowTick}
            openConversation={openConversation}
            assigneeName={assigneeName}
          />
        ))
      )}
    </ul>
  );
}