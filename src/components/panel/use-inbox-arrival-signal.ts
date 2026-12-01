"use client";

import { useEffect, useRef, type Dispatch, type SetStateAction } from "react";
import { claimInboxArrivalSignal } from "@/lib/inbox-arrival-chime";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";
import type { MutableRefObject } from "react";

/** Detecta subida de no leídos, toca aviso in-app y Notification API. */
export function useInboxArrivalSignal({
  unreadTotal,
  conversations,
  openFromNoticeRef,
  setArrivalNotice,
}: {
  unreadTotal: number;
  conversations: InboxConversation[];
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
}) {
  const prevUnreadRef = useRef<number | null>(null);

  useEffect(() => {
    const previous = prevUnreadRef.current;
    prevUnreadRef.current = unreadTotal;
    if (previous === null || unreadTotal <= previous) return;
    // Incluye el chat abierto: si no, no suena cuando el cliente escribe en ese hilo.
    const candidate = [...conversations]
      .filter((item) => item.unreadCount > 0)
      .sort((a, b) => (b.lastMessageAt || "").localeCompare(a.lastMessageAt || ""))[0];
    if (!candidate) return;
    const notice = {
      id: candidate.id,
      name: candidate.contactName || candidate.phone,
      preview: candidate.lastMessagePreview || "Nuevo mensaje",
    };
    const key = `inbox:${candidate.id}:${candidate.lastMessageAt}:${unreadTotal}`;
    if (!claimInboxArrivalSignal(key)) return;
    setArrivalNotice(notice);
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted" &&
      document.visibilityState !== "visible"
    ) {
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
  }, [unreadTotal, conversations, openFromNoticeRef, setArrivalNotice]);
}
