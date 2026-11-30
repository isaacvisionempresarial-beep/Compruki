"use client";

import { startTransition, useEffect, type Dispatch, type SetStateAction } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";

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
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") {
        if (threadQuery.trim()) {
          event.preventDefault();
          setThreadQuery("");
          return;
        }
        if (arrivalNotice) {
          event.preventDefault();
          setArrivalNotice(null);
          return;
        }
      }
      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) {
          return;
        }
      }
      const key = event.key.toLowerCase();
      if ((key === "n" || key === "t") && active?.id && !activeFollowup) {
        event.preventDefault();
        if (key === "t") createCrmHoy();
        else createCrmTomorrow();
        return;
      }
      if (key === "s" && activeFollowup && active?.id) {
        event.preventDefault();
        advanceActiveCrmStage();
        return;
      }
      if (key === "p" && activeFollowup && active?.id) {
        event.preventDefault();
        markActiveCrmHigh();
        return;
      }
      if (key === "c" && activeFollowup && active?.id) {
        event.preventDefault();
        snoozeActiveCrm("clear");
        return;
      }
      if ((key === "h" || key === "d" || key === "m" || key === "t") && activeFollowup && active?.id) {
        event.preventDefault();
        if (key === "h" || key === "d") {
          if (resolvingFollow) return;
          const fd = new FormData();
          fd.set("conversationId", active.id);
          fd.set("followupId", activeFollowup.id);
          fd.set("status", key === "d" ? "dismissed" : "done");
          startTransition(() => {
            resolveFollowAction(fd);
          });
          return;
        }
        snoozeActiveCrm(key === "t" ? "today" : "tomorrow");
        return;
      }
      const goNext = event.key === "]" || event.code === "BracketRight";
      const goPrev = event.key === "[" || event.code === "BracketLeft";
      if (!goNext && !goPrev) return;
      if (!(goNext ? nextReply : prevReply)) return;
      event.preventDefault();
      if (goNext) openNextReply();
      else openPrevReply();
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
