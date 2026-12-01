"use client";

import { useEffect } from "react";
import { dispatchInboxHotkey } from "@/components/panel/inbox-hotkey-dispatch";
import type { UseInboxHotkeysInput } from "@/components/panel/use-inbox-hotkeys-types";

/** Atajos de teclado del Inbox (CRM + navegación de cola). */
export function useInboxHotkeys(input: UseInboxHotkeysInput) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      dispatchInboxHotkey(event, input);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    input.arrivalNotice,
    input.threadQuery,
    input.setThreadQuery,
    input.setArrivalNotice,
    input.nextReply,
    input.prevReply,
    input.openNextReply,
    input.openPrevReply,
    input.active,
    input.activeFollowup,
    input.resolvingFollow,
    input.resolveFollowAction,
    input.createCrmHoy,
    input.createCrmTomorrow,
    input.advanceActiveCrmStage,
    input.markActiveCrmHigh,
    input.snoozeActiveCrm,
  ]);
}
