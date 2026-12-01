"use client";

import { useInboxScreenActiveThreadFeedbackHotkeys } from "@/components/panel/use-inbox-screen-active-thread-feedback-hotkeys";
import { useInboxScreenActiveThreadState } from "@/components/panel/use-inbox-screen-active-thread-state";
import { buildInboxScreenActiveThreadUiFeedbackArgs } from "@/components/panel/use-inbox-screen-active-thread-ui-feedback-args";
import type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";

export type { UseInboxScreenActiveThreadUiInput } from "@/components/panel/use-inbox-screen-active-thread-ui-types";

export function useInboxScreenActiveThreadUi(input: UseInboxScreenActiveThreadUiInput) {
  const threadState = useInboxScreenActiveThreadState({
    activeId: input.activeId,
    active: input.active,
    messages: input.messages,
    nowTick: input.nowTick,
    sendState: input.sendState,
    draftState: input.draftState,
    typingAction: input.typingAction,
    setPhoneCopied: input.setPhoneCopied,
    setCopiedMsgId: input.setCopiedMsgId,
    setBrokenMediaIds: input.setBrokenMediaIds,
  });

  const feedback = useInboxScreenActiveThreadFeedbackHotkeys(
    buildInboxScreenActiveThreadUiFeedbackArgs(input, threadState),
  );

  return { ...threadState, ...feedback };
}