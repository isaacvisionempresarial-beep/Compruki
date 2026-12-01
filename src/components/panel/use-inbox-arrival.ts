"use client";

import { useEffect, useState } from "react";
import {
  isInboxArrivalChimeMuted,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";
import { useInboxArrivalSignal } from "@/components/panel/use-inbox-arrival-signal";
import type {
  InboxArrivalNotice,
  UseInboxArrivalInput,
} from "@/components/panel/use-inbox-arrival-types";

export type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";

/** Chime, Notification API y aviso de llegada de mensajes no leídos. */
export function useInboxArrival({
  unreadTotal,
  conversations,
  openFromNoticeRef,
}: UseInboxArrivalInput) {
  const [arrivalNotice, setArrivalNotice] = useState<InboxArrivalNotice | null>(null);
  const [notifyOffer, setNotifyOffer] = useState(false);
  const [chimeMuted, setChimeMuted] = useState(false);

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

  useInboxArrivalSignal({
    unreadTotal,
    conversations,
    openFromNoticeRef,
    setArrivalNotice,
  });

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
