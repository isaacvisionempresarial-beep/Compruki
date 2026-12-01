"use client";

import { InboxThreadMessageItem } from "@/components/panel/inbox-thread-message-item";
import type { InboxThreadMessagesProps } from "@/components/panel/inbox-thread-messages-props";

export function InboxThreadMessagesList({
  threadQuery,
  messages,
  threadMessages,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  setDraft,
  composerRef,
}: Pick<
  InboxThreadMessagesProps,
  | "threadQuery"
  | "messages"
  | "threadMessages"
  | "brokenMediaIds"
  | "setBrokenMediaIds"
  | "copyMessageBody"
  | "copiedMsgId"
  | "deliveryMark"
  | "withinCustomerWindow"
  | "setDraft"
  | "composerRef"
>) {
  if (threadMessages.length === 0) {
    return (
      <p className="text-xs text-muted">
        {threadQuery.trim()
          ? "Nada coincide en este hilo."
          : messages.length > 0
            ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
            : "Sin mensajes. Escribe abajo o manda una plantilla."}
      </p>
    );
  }

  return (
    <>
      {threadMessages.map((msg) => (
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
      ))}
    </>
  );
}