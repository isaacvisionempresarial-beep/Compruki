"use client";

import { InboxThreadMessageItem } from "@/components/panel/inbox-thread-message-item";
import type { Dispatch, RefObject, SetStateAction } from "react";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadMessages({
  threadRef,
  threadQuery,
  messages,
  threadMessages,
  failedCount,
  showFailed,
  setShowFailed,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: {
  threadRef: RefObject<HTMLDivElement | null>;
  threadQuery: string;
  messages: InboxMessage[];
  threadMessages: InboxMessage[];
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  copyMessageBody: (messageId: string, body: string) => void | Promise<void>;
  copiedMsgId: string | null;
  deliveryMark: (
    status: string,
    outbound: boolean,
    detail?: string,
  ) => { text: string; title: string; className: string } | null;
  withinCustomerWindow: boolean;
  setDraft: Dispatch<SetStateAction<string>>;
  composerRef: RefObject<HTMLTextAreaElement | null>;
}) {
  return (
    <div
      ref={threadRef}
      className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
    >
      {failedCount > 0 ? (
        <button
          type="button"
          className="text-[11px] font-semibold text-muted hover:text-ink"
          onClick={() => setShowFailed((value) => !value)}
        >
          {showFailed ? "Ocultar mensajes fallidos" : `Mostrar ${failedCount} fallido(s)`}
        </button>
      ) : null}
      {threadMessages.length === 0 ? (
        <p className="text-xs text-muted">
          {threadQuery.trim()
            ? "Nada coincide en este hilo."
            : messages.length > 0
              ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
              : "Sin mensajes. Escribe abajo o manda una plantilla."}
        </p>
      ) : (
        threadMessages.map((msg) => (
          <InboxThreadMessageItem
            key={msg.id}
            msg={msg}
            brokenMediaIds={brokenMediaIds}
            setBrokenMediaIds={setBrokenMediaIds}
            copyMessageBody={copyMessageBody}
            copiedMsgId={copiedMsgId}
            deliveryMark={deliveryMark}
            withinCustomerWindow={withinCustomerWindow}
            setDraft={setDraft}
            composerRef={composerRef}
          />
        ))
      )}
    </div>
  );
}
