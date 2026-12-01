"use client";

import { cx } from "@/lib/cx";
import type { Dispatch, SetStateAction } from "react";

export function InboxScreenNoticesFeedback({
  feedbackError,
  feedbackOk,
  feedbackOkIsWarn,
  sendHasError,
  sendHasOk,
  queueNotice,
  setQueueNotice,
}: {
  feedbackError: string | null;
  feedbackOk: string | null;
  feedbackOkIsWarn: boolean;
  sendHasError: boolean;
  sendHasOk: boolean;
  queueNotice: string | null;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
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
    </>
  );
}