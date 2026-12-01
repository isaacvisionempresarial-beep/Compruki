import { claimInboxArrivalSignal } from "@/lib/inbox-arrival-chime";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";

export { tryInboxDesktopArrivalNotification } from "@/components/panel/use-inbox-arrival-signal-desktop";

export function pickInboxArrivalNotice(conversations: InboxConversation[]): InboxArrivalNotice | null {
  const candidate = [...conversations]
    .filter((item) => item.unreadCount > 0)
    .sort((a, b) => (b.lastMessageAt || "").localeCompare(a.lastMessageAt || ""))[0];
  if (!candidate) return null;
  return { id: candidate.id, name: candidate.contactName || candidate.phone, preview: candidate.lastMessagePreview || "Nuevo mensaje" };
}

export function claimInboxArrivalNotice( conversations: InboxConversation[], unreadTotal: number ): InboxArrivalNotice | null {
  const notice = pickInboxArrivalNotice(conversations);
  const candidate = notice ? conversations.find((item) => item.id === notice.id) : undefined;
  if (!notice || !candidate) return null;
  const key = `inbox:${candidate.id}:${candidate.lastMessageAt}:${unreadTotal}`;
  return claimInboxArrivalSignal(key) ? notice : null;
}
