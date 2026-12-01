"use client";

import { useEffect, useRef } from "react";
import {
  claimInboxArrivalNotice,
  tryInboxDesktopArrivalNotification,
} from "@/components/panel/use-inbox-arrival-signal-derived";
import type { UseInboxArrivalSignalProps } from "@/components/panel/use-inbox-arrival-signal-props";

/** Detecta subida de no leídos, toca aviso in-app y Notification API. */
export function useInboxArrivalSignal({
  unreadTotal,
  conversations,
  openFromNoticeRef,
  setArrivalNotice,
}: UseInboxArrivalSignalProps) {
  const prevUnreadRef = useRef<number | null>(null);

  useEffect(() => {
    const previous = prevUnreadRef.current;
    prevUnreadRef.current = unreadTotal;
    if (previous === null || unreadTotal <= previous) return;
    const notice = claimInboxArrivalNotice(conversations, unreadTotal);
    if (!notice) return;
    setArrivalNotice(notice);
    tryInboxDesktopArrivalNotification(notice, openFromNoticeRef);
  }, [unreadTotal, conversations, openFromNoticeRef, setArrivalNotice]);
}