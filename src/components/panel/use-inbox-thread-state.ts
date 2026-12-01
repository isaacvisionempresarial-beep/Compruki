"use client";

import { useInboxThreadClipboard } from "@/components/panel/use-inbox-thread-clipboard";
import { useInboxThreadComposer } from "@/components/panel/use-inbox-thread-composer";
import { useInboxThreadMessages } from "@/components/panel/use-inbox-thread-messages";
import type { UseInboxThreadStateInput } from "@/components/panel/use-inbox-thread-state-types";

/** Estado local del hilo: mensajes filtrados, composer, ventana 24h y clipboard. */
export function useInboxThreadState({
  activeId,
  active,
  messages,
  nowTick,
  sendState,
  draftState,
  typingAction,
  setPhoneCopied,
  setCopiedMsgId,
  setBrokenMediaIds,
}: UseInboxThreadStateInput) {
  const threadMessages = useInboxThreadMessages({
    activeId,
    messages,
    setPhoneCopied,
    setCopiedMsgId,
    setBrokenMediaIds,
  });

  const composer = useInboxThreadComposer({
    activeId,
    messages,
    nowTick,
    sendState,
    draftState,
    typingAction,
  });

  const clipboard = useInboxThreadClipboard({
    active,
    setPhoneCopied,
    setCopiedMsgId,
  });

  return {
    ...threadMessages,
    ...composer,
    ...clipboard,
  };
}
