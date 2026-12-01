"use client";

import { useEffect } from "react";
import { dispatchInboxHotkey } from "@/components/panel/inbox-hotkey-dispatch";
import type { UseInboxHotkeysInput } from "@/components/panel/use-inbox-hotkeys-types";

/** Atajos de teclado del Inbox (CRM + navegación de cola). */
export function useInboxHotkeys(input: UseInboxHotkeysInput) {
  const {
    threadQuery,
    setThreadQuery,
    arrivalNotice,
    setArrivalNotice,
    active,
    activeFollowup,
    resolvingFollow,
    resolveFollowAction,
    createCrmHoy,
    createCrmTomorrow,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    snoozeActiveCrm,
    nextReply,
    prevReply,
    openNextReply,
    openPrevReply,
  } = input;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      dispatchInboxHotkey(event, {
        threadQuery,
        setThreadQuery,
        arrivalNotice,
        setArrivalNotice,
        active,
        activeFollowup,
        resolvingFollow,
        resolveFollowAction,
        createCrmHoy,
        createCrmTomorrow,
        advanceActiveCrmStage,
        markActiveCrmHigh,
        snoozeActiveCrm,
        nextReply,
        prevReply,
        openNextReply,
        openPrevReply,
      });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    arrivalNotice,
    threadQuery,
    setThreadQuery,
    setArrivalNotice,
    nextReply,
    prevReply,
    openNextReply,
    openPrevReply,
    active,
    activeFollowup,
    resolvingFollow,
    resolveFollowAction,
    createCrmHoy,
    createCrmTomorrow,
    advanceActiveCrmStage,
    markActiveCrmHigh,
    snoozeActiveCrm,
  ]);
}
