"use client";

import {
  startTransition,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import {
  inboxMediaLabel,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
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
  const threadRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const typingSentAtRef = useRef<{ id: string; at: number } | null>(null);
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");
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

  useEffect(() => {
    if (sendState.ok) setComposerKey((n) => n + 1);
  }, [sendState.ok, sendState.messages.length]);

  useEffect(() => {
    const text = draftState.draft?.trim();
    if (!text) return;
    setDraft(text);
    window.requestAnimationFrame(() => {
      composerRef.current?.focus({ preventScroll: true });
    });
  }, [draftState.draft, draftState.ok]);

  useEffect(() => {
    setDraft("");
  }, [activeId, composerKey]);

  const customerWindow = useMemo(() => {
    const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
    if (!lastInbound) return { open: false, leftLabel: "", urgent: false };
    const endsAt = new Date(lastInbound.createdAt).getTime() + 24 * 60 * 60 * 1000;
    const leftMs = endsAt - nowTick;
    if (!Number.isFinite(leftMs) || leftMs <= 0) {
      return { open: false, leftLabel: "", urgent: false };
    }
    const hours = Math.floor(leftMs / 3_600_000);
    const mins = Math.floor((leftMs % 3_600_000) / 60_000);
    const leftLabel = hours > 0 ? `${hours}h ${mins}m` : `${Math.max(1, mins)}m`;
    return { open: true, leftLabel, urgent: leftMs < 2 * 3_600_000 };
  }, [messages, nowTick]);
  const withinCustomerWindow = customerWindow.open;

  useEffect(() => {
    if (!withinCustomerWindow) return;
    const el = composerRef.current;
    if (!el || el.disabled) return;
    el.focus({ preventScroll: true });
  }, [activeId, composerKey, withinCustomerWindow]);

  function maybeSignalTyping() {
    if (!activeId || !withinCustomerWindow) return;
    const now = Date.now();
    const prev = typingSentAtRef.current;
    if (prev?.id === activeId && now - prev.at < 20_000) return;
    typingSentAtRef.current = { id: activeId, at: now };
    const fd = new FormData();
    fd.set("conversationId", activeId);
    startTransition(() => {
      typingAction(fd);
    });
  }

  async function copyActivePhone() {
    if (!active?.phone) return;
    try {
      await navigator.clipboard.writeText(active.phone);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 1600);
    } catch {
      setPhoneCopied(false);
    }
  }

  async function copyMessageBody(messageId: string, body: string) {
    const text = body.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(messageId);
      window.setTimeout(() => {
        setCopiedMsgId((current) => (current === messageId ? null : current));
      }, 1400);
    } catch {
      setCopiedMsgId(null);
    }
  }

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