"use client";

import { useEffect } from "react";
import {
  isInboxArrivalChimeMuted,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival-types";

export function useInboxArrivalEffects({
  unreadTotal,
  arrivalNotice,
  setArrivalNotice,
  setNotifyOffer,
  setChimeMuted,
}: {
  unreadTotal: number;
  arrivalNotice: InboxArrivalNotice | null;
  setArrivalNotice: (notice: InboxArrivalNotice | null) => void;
  setNotifyOffer: (offer: boolean) => void;
  setChimeMuted: (muted: boolean) => void;
}) {
  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setNotifyOffer(Notification.permission === "default");
  }, [setNotifyOffer]);

  useEffect(() => {
    setChimeMuted(isInboxArrivalChimeMuted());
  }, [setChimeMuted]);

  useEffect(() => {
    unlockInboxArrivalChime();
  }, []);

  useEffect(() => {
    if (!arrivalNotice) return;
    const id = window.setTimeout(() => setArrivalNotice(null), 8_000);
    return () => window.clearTimeout(id);
  }, [arrivalNotice, setArrivalNotice]);

  useEffect(() => {
    const base = "Inbox WhatsApp";
    document.title = unreadTotal > 0 ? `(${unreadTotal}) ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [unreadTotal]);
}
