"use client";

import { type Dispatch, type SetStateAction } from "react";
import { useInboxThreadClipboard } from "@/components/panel/use-inbox-thread-clipboard";
import { useInboxThreadComposer } from "@/components/panel/use-inbox-thread-composer";
import { useInboxThreadMessages } from "@/components/panel/use-inbox-thread-messages";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type FormAction = (payload: FormData) => void;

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
}: {
  activeId: string | null;
  active: InboxConversation | null;
  messages: InboxMessage[];
  nowTick: number;
  sendState: InboxActionState;
  draftState: InboxActionState;
  typingAction: FormAction;
  setPhoneCopied: (value: boolean) => void;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
}) {
  const {
    threadRef,
    showFailed,
    setShowFailed,
    threadQuery,
    setThreadQuery,
    failedCount,
    threadMessages,
  } = useInboxThreadMessages({
    activeId,
    messages,
    setPhoneCopied,
    setCopiedMsgId,
    setBrokenMediaIds,
  });

  const {
    composerRef,
    composerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    customerWindow,
    withinCustomerWindow,
    maybeSignalTyping,
  } = useInboxThreadComposer({
    activeId,
    messages,
    nowTick,
    sendState,
    draftState,
    typingAction,
  });

  const { copyActivePhone, copyMessageBody } = useInboxThreadClipboard({
    active,
    setPhoneCopied,
    setCopiedMsgId,
  });

  return {
    threadRef,
    composerRef,
    composerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    showFailed,
    setShowFailed,
    threadQuery,
    setThreadQuery,
    failedCount,
    threadMessages,
    customerWindow,
    withinCustomerWindow,
    maybeSignalTyping,
    copyActivePhone,
    copyMessageBody,
  };
}