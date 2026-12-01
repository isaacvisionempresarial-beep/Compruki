"use client";

import type { UseInboxThreadComposerInput } from "@/components/panel/use-inbox-thread-composer-types";
import { useInboxThreadComposerRuntime } from "@/components/panel/use-inbox-thread-composer-runtime";
import { useInboxThreadComposerState } from "@/components/panel/use-inbox-thread-composer-state";

export function useInboxThreadComposer({
  activeId,
  messages,
  nowTick,
  sendState,
  draftState,
  typingAction,
}: UseInboxThreadComposerInput) {
  const { setComposerKey, ...state } = useInboxThreadComposerState(messages, nowTick);
  const maybeSignalTyping = useInboxThreadComposerRuntime({
    activeId,
    sendState,
    draftState,
    typingAction,
    setComposerKey,
    composerKey: state.composerKey,
    setDraft: state.setDraft,
    composerRef: state.composerRef,
    withinCustomerWindow: state.withinCustomerWindow,
  });
  return { ...state, maybeSignalTyping };
}