import { inboxBtn as btn } from "@/lib/inbox-shared";
import { InboxComposerSendSuccessCrmSnoozeClear } from "@/components/panel/inbox-composer-send-success-crm-snooze-clear";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function InboxComposerSendSuccessCrmSnoozeExtra({
  activeFollowup,
  snoozeActiveCrm,
  markActiveCrmHigh,
  savingCrmMeta,
}: {
  activeFollowup: PhoneFollowupChip;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  savingCrmMeta: boolean;
}) {
  return (
    <>
      <button
        type="button"
        className={btn}
        title="Posponer 7 días"
        disabled={savingCrmMeta}
        onClick={() => snoozeActiveCrm("plus7")}
      >
        {savingCrmMeta ? "…" : "+7d"}
      </button>
      <button
        type="button"
        className={btn}
        title="Marcar prioridad alta (tecla P)"
        disabled={savingCrmMeta || activeFollowup.high}
        onClick={markActiveCrmHigh}
      >
        {savingCrmMeta ? "…" : "Alta"}
      </button>
      {activeFollowup.dueAt ? (
        <InboxComposerSendSuccessCrmSnoozeClear
          snoozeActiveCrm={snoozeActiveCrm}
          savingCrmMeta={savingCrmMeta}
        />
      ) : null}
    </>
  );
}
