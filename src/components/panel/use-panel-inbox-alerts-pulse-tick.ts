"use client";

import { claimInboxArrivalSignal } from "@/lib/inbox-arrival-chime";
import type { PanelInboxAlertsPulseTickArgs } from "@/components/panel/use-panel-inbox-alerts-pulse-tick-args";
import type { PanelInboxPulse } from "@/components/panel/panel-inbox-alerts-types";

export async function runPanelInboxAlertsPulseTick({
  cancelled,
  pathname,
  prevUnread,
  primed,
  setToast,
}: PanelInboxAlertsPulseTickArgs) {
  if (document.visibilityState !== "visible") return;
  try {
    const res = await fetch("/api/panel/inbox-pulse", {
      credentials: "same-origin",
      cache: "no-store",
    });
    if (!res.ok || cancelled()) return;
    const data = (await res.json()) as PanelInboxPulse;
    const unread = Number(data.unread) || 0;
    const previous = prevUnread.current;
    prevUnread.current = unread;

    if (!primed.current) {
      primed.current = true;
      return;
    }
    if (previous === null || unread <= previous) return;
    const latest = data.latest;
    if (!latest?.id) return;

    const key = `pulse:${latest.id}:${latest.at}:${unread}`;
    if (!claimInboxArrivalSignal(key)) return;

    // En Inbox ya hay banner propio; aquí solo pitido (claim arriba).
    if (pathname.startsWith("/panel/inbox")) return;
    setToast(latest);
  } catch {
    // silencioso
  }
}
