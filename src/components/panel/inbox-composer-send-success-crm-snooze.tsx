"use client";

import { inboxBtn as btn } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { InboxComposerSendSuccessCrmSnoozeExtra } from "@/components/panel/inbox-composer-send-success-crm-snooze-extra";

export function InboxComposerSendSuccessCrmSnooze({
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
        title="Posponer a mañana (tecla M)"
        disabled={savingCrmMeta}
        onClick={() => snoozeActiveCrm("tomorrow")}
      >
        {savingCrmMeta ? "…" : "Mañana"}
      </button>
      <button
        type="button"
        className={btn}
        title="Posponer 2 días"
        disabled={savingCrmMeta}
        onClick={() => snoozeActiveCrm("plus2")}
      >
        {savingCrmMeta ? "…" : "+2d"}
      </button>
      <InboxComposerSendSuccessCrmSnoozeExtra
        activeFollowup={activeFollowup}
        snoozeActiveCrm={snoozeActiveCrm}
        markActiveCrmHigh={markActiveCrmHigh}
        savingCrmMeta={savingCrmMeta}
      />
    </>
  );
}
