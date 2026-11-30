"use client";

import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";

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
        <div
          role="status"
          className="elevate-1 flex items-center gap-2 rounded-[10px] border border-line bg-card px-2.5 py-2"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink">Nuevo · {arrivalNotice.name}</p>
            <p className="truncate text-[11px] text-muted">{arrivalNotice.preview}</p>
          </div>
          <button
            type="button"
            className={btnDark}
            title="Abrir y asignarme si está libre"
            onClick={() => {
              const id = arrivalNotice.id;
              setArrivalNotice(null);
              setFilter("awaiting");
              openConversation(id, { claimIfFree: true });
            }}
          >
            Abrir
          </button>
          <button
            type="button"
            className={btn}
            aria-label="Cerrar aviso (Esc)"
            title="Cerrar (Esc)"
            onClick={() => setArrivalNotice(null)}
          >
            ×
          </button>
        </div>
      ) : null}
    </>
  );
}