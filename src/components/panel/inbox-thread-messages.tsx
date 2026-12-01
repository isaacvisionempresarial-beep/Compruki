"use client";

import { InboxThreadMessagesList } from "@/components/panel/inbox-thread-messages-list";
import type { InboxThreadMessagesProps } from "@/components/panel/inbox-thread-messages-props";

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
}: InboxThreadMessagesProps) {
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
      <InboxThreadMessagesList
        threadQuery={threadQuery}
        messages={messages}
        threadMessages={threadMessages}
        brokenMediaIds={brokenMediaIds}
        setBrokenMediaIds={setBrokenMediaIds}
        copyMessageBody={copyMessageBody}
        copiedMsgId={copiedMsgId}
        deliveryMark={deliveryMark}
        withinCustomerWindow={withinCustomerWindow}
        setDraft={setDraft}
        composerRef={composerRef}
      />
    </div>
  );
}