"use client";

import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { inboxMediaLabel } from "@/lib/inbox-quick-replies";
import type { InboxMessage } from "@/server/whatsapp-inbox";

/** Filtrado del hilo, búsqueda local y scroll automático. */
export function useInboxThreadMessages({
  activeId,
  messages,
  setPhoneCopied,
  setCopiedMsgId,
  setBrokenMediaIds,
}: {
  activeId: string | null;
  messages: InboxMessage[];
  setPhoneCopied: (value: boolean) => void;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
}) {
  const threadRef = useRef<HTMLDivElement>(null);
  const [showFailed, setShowFailed] = useState(false);
  const [threadQuery, setThreadQuery] = useState("");

  const failedCount = useMemo(
    () =>
      messages.filter((msg) => msg.direction === "outbound" && msg.deliveryStatus === "failed")
        .length,
    [messages],
  );

  const threadMessages = useMemo(() => {
    const base =
      showFailed || failedCount === 0
        ? messages
        : messages.filter(
            (msg) => !(msg.direction === "outbound" && msg.deliveryStatus === "failed"),
          );
    const q = threadQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((msg) => {
      const media = inboxMediaLabel(msg.messageType)?.toLowerCase() || "";
      return msg.body.toLowerCase().includes(q) || media.includes(q);
    });
  }, [messages, showFailed, failedCount, threadQuery]);

  useEffect(() => {
    setShowFailed(false);
    setPhoneCopied(false);
    setCopiedMsgId(null);
    setBrokenMediaIds({});
    setThreadQuery("");
  }, [activeId, setPhoneCopied, setCopiedMsgId, setBrokenMediaIds]);

  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    if (threadQuery.trim()) {
      el.scrollTop = 0;
      return;
    }
    el.scrollTop = el.scrollHeight;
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