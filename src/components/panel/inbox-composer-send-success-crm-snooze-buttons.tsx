"use client";

import { InboxComposerSendSuccessCrmSnoozeButton as Btn } from "@/components/panel/inbox-composer-send-success-crm-snooze-button";

type Due = "today" | "tomorrow" | "plus2" | "plus7" | "clear";

export function InboxComposerSendSuccessCrmSnoozeButtons({ snoozeActiveCrm, markActiveCrmHigh, savingCrmMeta: s, high, hasDue }: { snoozeActiveCrm: (due: Due) => void; markActiveCrmHigh: () => void; savingCrmMeta: boolean; high: boolean; hasDue: boolean }) {
  return (
    <>
      <Btn title="Posponer a mañana (tecla M)" label="Mañana" saving={s} onClick={() => snoozeActiveCrm("tomorrow")} />
      <Btn title="Posponer 2 días" label="+2d" saving={s} onClick={() => snoozeActiveCrm("plus2")} />
      <Btn title="Posponer 7 días" label="+7d" saving={s} onClick={() => snoozeActiveCrm("plus7")} />
      <Btn title="Marcar prioridad alta (tecla P)" label="Alta" saving={s} disabled={high} onClick={markActiveCrmHigh} />
      {hasDue ? <Btn title="Quitar fecha de vencimiento (tecla C)" label="Sin fecha" saving={s} onClick={() => snoozeActiveCrm("clear")} /> : null}
    </>
  );
}
