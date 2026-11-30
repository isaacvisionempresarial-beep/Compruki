"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import {
  claimInboxArrivalSignal,
  isInboxArrivalChimeMuted,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxArrivalNotice = {
  id: string;
  name: string;
  preview: string;
};

/** Chime, Notification API y aviso de llegada de mensajes no leídos. */
export function useInboxArrival({
  unreadTotal,
  conversations,
  openFromNoticeRef,
}: {
  unreadTotal: number;
  conversations: InboxConversation[];
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
}) {
  const [arrivalNotice, setArrivalNotice] = useState<InboxArrivalNotice | null>(null);
  const [notifyOffer, setNotifyOffer] = useState(false);
  const [chimeMuted, setChimeMuted] = useState(false);
  const prevUnreadRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setNotifyOffer(Notification.permission === "default");
  }, []);

  useEffect(() => {
    setChimeMuted(isInboxArrivalChimeMuted());
  }, []);

  useEffect(() => {
    unlockInboxArrivalChime();
  }, []);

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
  }, [unreadTotal, conversations, openFromNoticeRef]);

  useEffect(() => {
    if (!arrivalNotice) return;
    const id = window.setTimeout(() => setArrivalNotice(null), 8_000);
    return () => window.clearTimeout(id);
  }, [arrivalNotice]);

  useEffect(() => {
    const base = "Inbox WhatsApp";
    document.title = unreadTotal > 0 ? `(${unreadTotal}) ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [unreadTotal]);

  return {
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
  };
}
