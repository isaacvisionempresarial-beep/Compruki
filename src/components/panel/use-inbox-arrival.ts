"use client";

import { useState } from "react";
import { useInboxArrivalEffects } from "@/components/panel/use-inbox-arrival-effects";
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

  useInboxArrivalEffects({
    unreadTotal,
    arrivalNotice,
    setArrivalNotice,
    setNotifyOffer,
    setChimeMuted,
  });

  useInboxArrivalSignal({
    unreadTotal,
    conversations,
    openFromNoticeRef,
    setArrivalNotice,
  });

  return {
    arrivalNotice,
    setArrivalNotice,
    notifyOffer,
    setNotifyOffer,
    chimeMuted,
    setChimeMuted,
  };
}
