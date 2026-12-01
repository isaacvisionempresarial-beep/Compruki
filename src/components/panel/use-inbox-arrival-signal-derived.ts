import { claimInboxArrivalSignal } from "@/lib/inbox-arrival-chime";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";
import type { MutableRefObject } from "react";

export function pickInboxArrivalNotice(conversations: InboxConversation[]): InboxArrivalNotice | null {
  const candidate = [...conversations]
    .filter((item) => item.unreadCount > 0)
    .sort((a, b) => (b.lastMessageAt || "").localeCompare(a.lastMessageAt || ""))[0];
  if (!candidate) return null;
  return {
    id: candidate.id,
    name: candidate.contactName || candidate.phone,
    preview: candidate.lastMessagePreview || "Nuevo mensaje",
  };
}

export function claimInboxArrivalNotice(
  conversations: InboxConversation[],
  unreadTotal: number,
): InboxArrivalNotice | null {
  const notice = pickInboxArrivalNotice(conversations);
  if (!notice) return null;
  const candidate = conversations.find((item) => item.id === notice.id);
  if (!candidate) return null;
  const key = `inbox:${candidate.id}:${candidate.lastMessageAt}:${unreadTotal}`;
  if (!claimInboxArrivalSignal(key)) return null;
  return notice;
}

export function tryInboxDesktopArrivalNotification(
  notice: InboxArrivalNotice,
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>,
) {
  if (
    typeof window === "undefined" ||
    !("Notification" in window) ||
    Notification.permission !== "granted" ||
    document.visibilityState === "visible"
  ) {
    return;
  }
  try {
    const desktop = new Notification(`Compruki · ${notice.name}`, {
      body: notice.preview.slice(0, 120),
      tag: `inbox-${notice.id}`,
    });
    desktop.onclick = () => {
      window.focus();
      desktop.close();
      openFromNoticeRef.current(notice.id);
    };
  } catch {
    // Algunos navegadores bloquean Notification sin gesto previo.
  }
}