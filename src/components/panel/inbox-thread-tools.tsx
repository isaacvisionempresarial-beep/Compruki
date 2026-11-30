"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export function InboxThreadTools({
  threadQuery,
  setThreadQuery,
  messages,
  threadMessages,
}: {
  threadQuery: string;
  setThreadQuery: (value: string) => void;
  messages: InboxMessage[];
  threadMessages: InboxMessage[];
}) {
  return (
    <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1">
      <input
        value={threadQuery}
        onChange={(event) => setThreadQuery(event.target.value)}
        placeholder="Buscar en este hilo…"
        aria-label="Buscar en este hilo"
        className={cx(ctrl, "min-w-0 flex-1")}
      />
      {threadQuery.trim() ? (
        <span className="shrink-0 text-[10px] tabular-nums text-muted">
          {threadMessages.length}/{messages.length}
        </span>
      ) : null}
    </div>
  );
}