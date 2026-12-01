"use client";

import { useMemo, useRef, useState } from "react";
import { type QuickReplyCategory } from "@/lib/inbox-quick-replies";
import { buildCustomerWindow } from "@/components/panel/use-inbox-thread-composer-window";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function useInboxThreadComposerState(messages: InboxMessage[], nowTick: number) {
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");

  const customerWindow = useMemo(() => buildCustomerWindow(messages, nowTick), [messages, nowTick]);
  const withinCustomerWindow = customerWindow.open;

  return {
    composerRef,
    composerKey,
    setComposerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    customerWindow,
    withinCustomerWindow,
  };
}