"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import { dispatchInboxHotkey } from "@/components/panel/inbox-hotkey-dispatch";

type FormAction = (payload: FormData) => void;

/** Atajos de teclado del Inbox (CRM + navegación de cola). */
export function useInboxHotkeys({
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
}: {
  threadQuery: string;
  setThreadQuery: Dispatch<SetStateAction<string>>;
  arrivalNotice: InboxArrivalNotice | null;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  resolvingFollow: boolean;
  resolveFollowAction: FormAction;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void;
  markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  openNextReply: () => void;
  openPrevReply: () => void;
}) {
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