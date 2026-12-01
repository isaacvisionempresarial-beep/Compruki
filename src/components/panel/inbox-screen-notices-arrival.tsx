"use client";

import { inboxBtn as btn, inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import type { InboxScreenArrivalNoticeProps } from "@/components/panel/inbox-screen-notices-arrival-props";

export function InboxScreenArrivalNotice({
  arrivalNotice,
  setArrivalNotice,
  setFilter,
  openConversation,
}: InboxScreenArrivalNoticeProps) {
  return (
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
  );
}