import { startTransition, type Dispatch, type SetStateAction } from "react";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";

type FormAction = (payload: FormData) => void;

export type InboxHotkeyContext = {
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
};

function hotkeyTargetIsField(target: HTMLElement | null) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

/** Maneja un keydown del Inbox (CRM, cola y búsqueda). */
export function dispatchInboxHotkey(event: KeyboardEvent, ctx: InboxHotkeyContext) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === "Escape") {
    if (ctx.threadQuery.trim()) {
      event.preventDefault();
      ctx.setThreadQuery("");
      return;
    }
    if (ctx.arrivalNotice) {
      event.preventDefault();
      ctx.setArrivalNotice(null);
      return;
    }
  }
  if (hotkeyTargetIsField(event.target as HTMLElement | null)) return;

  const key = event.key.toLowerCase();
  if ((key === "n" || key === "t") && ctx.active?.id && !ctx.activeFollowup) {
    event.preventDefault();
    if (key === "t") ctx.createCrmHoy();
    else ctx.createCrmTomorrow();
    return;
  }
  if (key === "s" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.advanceActiveCrmStage();
    return;
  }
  if (key === "p" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.markActiveCrmHigh();
    return;
  }
  if (key === "c" && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    ctx.snoozeActiveCrm("clear");
    return;
  }
  if ((key === "h" || key === "d" || key === "m" || key === "t") && ctx.activeFollowup && ctx.active?.id) {
    event.preventDefault();
    if (key === "h" || key === "d") {
      if (ctx.resolvingFollow) return;
      const fd = new FormData();
      fd.set("conversationId", ctx.active.id);
      fd.set("followupId", ctx.activeFollowup.id);
      fd.set("status", key === "d" ? "dismissed" : "done");
      startTransition(() => {
        ctx.resolveFollowAction(fd);
      });
      return;
    }
    ctx.snoozeActiveCrm(key === "t" ? "today" : "tomorrow");
    return;
  }
  const goNext = event.key === "]" || event.code === "BracketRight";
  const goPrev = event.key === "[" || event.code === "BracketLeft";
  if (!goNext && !goPrev) return;
  if (!(goNext ? ctx.nextReply : ctx.prevReply)) return;
  event.preventDefault();
  if (goNext) ctx.openNextReply();
  else ctx.openPrevReply();
}