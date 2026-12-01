import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxAsideListItemBadgesBotQueue({ item }: { item: InboxConversation }) {
  if (!item.botQueue) return null;
  return (
    <span
      className="rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning"
      title={item.botQueue === "escalated" ? "Bot escaló a CRM — tomar chat" : "Bot en handoff — tomar chat"}
    >
      {item.botQueue === "escalated" ? "Escalado" : "Handoff"}
    </span>
  );
}