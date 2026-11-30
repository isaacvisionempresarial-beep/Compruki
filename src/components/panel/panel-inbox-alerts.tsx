"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  claimInboxArrivalSignal,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";

type PulseLatest = {
  id: string;
  name: string;
  preview: string;
  at: string;
};

type Pulse = {
  unread: number;
  latest: PulseLatest | null;
};

/**
 * Avisa en cualquier pantalla del panel (no solo Inbox): toast + pitido
 * cuando suben los no leídos de WhatsApp.
 */
export function PanelInboxAlerts({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const [toast, setToast] = useState<PulseLatest | null>(null);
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
        const data = (await res.json()) as Pulse;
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

  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-14 z-40 flex justify-center px-3 sm:top-16 lg:justify-end lg:pr-8">
      <Link
        href={`/panel/inbox?c=${encodeURIComponent(toast.id)}&f=unread`}
        className="pointer-events-auto elevate-2 flex max-w-md items-start gap-3 rounded-[12px] border border-accent/50 bg-card px-3 py-2.5 shadow-sm"
        onClick={() => setToast(null)}
      >
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/15 text-xs font-bold text-accent-strong">
          WA
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-ink">Nuevo · {toast.name}</span>
          <span className="mt-0.5 block truncate text-xs text-muted">{toast.preview}</span>
        </span>
      </Link>
    </div>
  );
}
