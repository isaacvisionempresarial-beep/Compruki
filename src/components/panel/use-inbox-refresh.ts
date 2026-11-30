"use client";

import { useEffect, useState } from "react";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export function useInboxNowTick() {
  const [nowTick, setNowTick] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  return nowTick;
}

/** Polls de `router.refresh` tras envío y cuando la pestaña vuelve al foco. */
export function useInboxPollRefresh({
  router,
  sendState,
  busyQueue,
}: {
  router: { refresh: () => void };
  sendState: InboxActionState;
  busyQueue: boolean;
}) {
  // Tras enviar, refresca seguido para ver ✓✓ entregado/leído.
  useEffect(() => {
    if (!sendState.ok) return;
    const timers = [2_000, 5_000, 10_000, 18_000].map((ms) =>
      window.setTimeout(() => router.refresh(), ms),
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [sendState.ok, sendState.messages.length, router]);

  useEffect(() => {
    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", refreshIfVisible);
    const intervalMs = busyQueue ? 6_000 : 12_000;
    const id = window.setInterval(refreshIfVisible, intervalMs);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", refreshIfVisible);
      window.clearInterval(id);
    };
  }, [router, busyQueue]);
}