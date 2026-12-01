import { inboxBtn as btn } from "@/lib/inbox-shared";

export function InboxComposerSendSuccessCrmSnoozeClear({
  snoozeActiveCrm,
  savingCrmMeta,
}: {
  snoozeActiveCrm: (due: "clear") => void;
  savingCrmMeta: boolean;
}) {
  return (
    <button
      type="button"
      className={btn}
      title="Quitar fecha de vencimiento (tecla C)"
      disabled={savingCrmMeta}
      onClick={() => snoozeActiveCrm("clear")}
    >
      {savingCrmMeta ? "…" : "Sin fecha"}
    </button>
  );
}
