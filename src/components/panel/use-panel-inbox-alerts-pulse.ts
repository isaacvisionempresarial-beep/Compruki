"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  claimInboxArrivalSignal,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";
import type {
  PanelInboxPulse,
  PanelInboxPulseLatest,
} from "@/components/panel/panel-inbox-alerts-types";

export function usePanelInboxAlertsPulse(enabled: boolean) {
  const pathname = usePathname();
  const [toast, setToast] = useState<PanelInboxPulseLatest | null>(null);
  const prevUnread = useRef<number | null>(null);
  const primed = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const unlock = () => unlockInboxArrivalChime();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    async function tick() {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/panel/inbox-pulse", {
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!res.ok || cancelled) return;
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

    void tick();
    const id = window.setInterval(() => void tick(), 4_000);
    const onVis = () => {
      if (document.visibilityState === "visible") void tick();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelled = true;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [enabled, pathname]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 10_000);
    return () => window.clearTimeout(id);
  }, [toast]);

  return { toast, dismissToast: () => setToast(null) };
}
