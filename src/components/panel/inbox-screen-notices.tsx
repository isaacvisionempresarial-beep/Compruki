"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import type { InboxFilterId } from "@/lib/inbox-shared";
import { InboxScreenArrivalNotice } from "@/components/panel/inbox-screen-notices-arrival";

export function InboxScreenNotices({
  feedbackError,
  feedbackOk,
  feedbackOkIsWarn,
  sendHasError,
  sendHasOk,
  queueNotice,
  setQueueNotice,
  arrivalNotice,
  setArrivalNotice,
  setFilter,
  openConversation,
}: {
  feedbackError: string | null;
  feedbackOk: string | null;
  feedbackOkIsWarn: boolean;
  sendHasError: boolean;
  sendHasOk: boolean;
  queueNotice: string | null;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  arrivalNotice: { id: string; name: string; preview: string } | null;
  setArrivalNotice: Dispatch<
    SetStateAction<{ id: string; name: string; preview: string } | null>
  >;
  setFilter: Dispatch<SetStateAction<InboxFilterId>>;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
}) {
  return (
    <>
      {feedbackError && !sendHasError ? <p className="text-xs text-danger">{feedbackError}</p> : null}
      {feedbackOk && !sendHasOk ? (
        <p className={cx("text-xs", feedbackOkIsWarn ? "text-warning" : "text-success")}>{feedbackOk}</p>
      ) : null}
      {queueNotice ? (
        <p role="status" className="text-xs font-medium text-muted">
          {queueNotice}
          <button
            type="button"
            className="ml-2 font-semibold text-ink underline-offset-2 hover:underline"
            onClick={() => setQueueNotice(null)}
          >
            Cerrar
          </button>
        </p>
      ) : null}

      {arrivalNotice ? (
        <InboxScreenArrivalNotice
          arrivalNotice={arrivalNotice}
          setArrivalNotice={setArrivalNotice}
          setFilter={setFilter}
          openConversation={openConversation}
        />
      ) : null}
    </>
  );
}
