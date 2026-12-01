"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";

type Due = "today" | "tomorrow" | "plus2" | "plus7" | "clear";

export function InboxComposerSendSuccessCrmSnoozeButtons({
  snoozeActiveCrm,
  markActiveCrmHigh,
  savingCrmMeta,
  high,
  hasDue,
}: {
  snoozeActiveCrm: (due: Due) => void;
  markActiveCrmHigh: () => void;
  savingCrmMeta: boolean;
  high: boolean;
  hasDue: boolean;
}) {
  return (
    <>
      <button type="button" className={btn} title="Posponer a mañana (tecla M)" disabled={savingCrmMeta} onClick={() => snoozeActiveCrm("tomorrow")}>
        {savingCrmMeta ? "…" : "Mañana"}
      </button>
      <button type="button" className={btn} title="Posponer 2 días" disabled={savingCrmMeta} onClick={() => snoozeActiveCrm("plus2")}>
        {savingCrmMeta ? "…" : "+2d"}
      </button>
      <button type="button" className={btn} title="Posponer 7 días" disabled={savingCrmMeta} onClick={() => snoozeActiveCrm("plus7")}>
        {savingCrmMeta ? "…" : "+7d"}
      </button>
      <button type="button" className={btn} title="Marcar prioridad alta (tecla P)" disabled={savingCrmMeta || high} onClick={markActiveCrmHigh}>
        {savingCrmMeta ? "…" : "Alta"}
      </button>
      {hasDue ? (
        <button type="button" className={btn} title="Quitar fecha de vencimiento (tecla C)" disabled={savingCrmMeta} onClick={() => snoozeActiveCrm("clear")}>
          {savingCrmMeta ? "…" : "Sin fecha"}
        </button>
      ) : null}
    </>
  );
}
