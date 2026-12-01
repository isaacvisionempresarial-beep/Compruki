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
import { type QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

type FormAction = (payload: FormData) => void;

/** Composer, ventana 24h del cliente e indicador de escritura. */
export function useInboxThreadComposer({
  activeId,
  messages,
  nowTick,
  sendState,
  draftState,
  typingAction,
}: {
  activeId: string | null;
  messages: InboxMessage[];
  nowTick: number;
  sendState: InboxActionState;
  draftState: InboxActionState;
  typingAction: FormAction;
}) {
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const typingSentAtRef = useRef<{ id: string; at: number } | null>(null);
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");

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

  return {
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
  };
}