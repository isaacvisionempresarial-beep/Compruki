"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterInboxThreadMessages } from "@/components/panel/use-inbox-thread-messages-filter";
import {
  inboxThreadMessagesFailedCount,
  syncInboxThreadScroll,
} from "@/components/panel/use-inbox-thread-messages-derived";
import type { UseInboxThreadMessagesProps } from "@/components/panel/use-inbox-thread-messages-hook-props";

/** Filtrado del hilo, búsqueda local y scroll automático. */
export function useInboxThreadMessages({
  activeId,
  messages,
  setPhoneCopied,
  setCopiedMsgId,
  setBrokenMediaIds,
}: UseInboxThreadMessagesProps) {
  const threadRef = useRef<HTMLDivElement>(null);
  const [showFailed, setShowFailed] = useState(false);
  const [threadQuery, setThreadQuery] = useState("");

  const failedCount = useMemo(() => inboxThreadMessagesFailedCount(messages), [messages]);

  const threadMessages = useMemo(
    () => filterInboxThreadMessages(messages, showFailed, failedCount, threadQuery),
    [messages, showFailed, failedCount, threadQuery],
  );

  useEffect(() => {
    setShowFailed(false);
    setPhoneCopied(false);
    setCopiedMsgId(null);
    setBrokenMediaIds({});
    setThreadQuery("");
  }, [activeId, setPhoneCopied, setCopiedMsgId, setBrokenMediaIds]);

  useEffect(() => {
    syncInboxThreadScroll(threadRef.current, threadQuery);
  }, [activeId, threadMessages, threadQuery]);

  return {
    threadRef,
    showFailed,
    setShowFailed,
    threadQuery,
    setThreadQuery,
    failedCount,
    threadMessages,
  };
}