"use client";

import { useInboxThreadState } from "@/components/panel/use-inbox-thread-state";
import type { UseInboxScreenActiveThreadStateInput } from "@/components/panel/use-inbox-screen-active-thread-state-input";

export type { UseInboxScreenActiveThreadStateInput } from "@/components/panel/use-inbox-screen-active-thread-state-input";

export function useInboxScreenActiveThreadState(input: UseInboxScreenActiveThreadStateInput) {
  return useInboxThreadState({
    activeId: input.activeId, active: input.active, messages: input.messages, nowTick: input.nowTick,
    sendState: input.sendState, draftState: input.draftState, typingAction: input.typingAction,
    setPhoneCopied: input.setPhoneCopied, setCopiedMsgId: input.setCopiedMsgId, setBrokenMediaIds: input.setBrokenMediaIds,
  });
}
