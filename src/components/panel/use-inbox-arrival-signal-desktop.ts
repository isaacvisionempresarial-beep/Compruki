import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";
import type { MutableRefObject } from "react";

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