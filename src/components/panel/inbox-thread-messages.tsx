"use client";

import { InboxThreadMessagesFailedToggle } from "@/components/panel/inbox-thread-messages-failed-toggle";
import { InboxThreadMessagesList } from "@/components/panel/inbox-thread-messages-list";
import type { InboxThreadMessagesProps } from "@/components/panel/inbox-thread-messages-props";

export function InboxThreadMessages({
  threadRef,
  failedCount,
  showFailed,
  setShowFailed,
  ...listProps
}: InboxThreadMessagesProps) {
  return (
    <div
      ref={threadRef}
      className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
    >
      <InboxThreadMessagesFailedToggle
        failedCount={failedCount}
        showFailed={showFailed}
        setShowFailed={setShowFailed}
      />
      <InboxThreadMessagesList {...listProps} />
    </div>
  );
}
