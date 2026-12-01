"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

export function InboxCrmStripActiveMetaFormDue({
  activeFollowup,
  savingCrmMeta,
}: {
  activeFollowup: PhoneFollowupChip;
  savingCrmMeta: boolean;
}) {
  return (
    <>
      <select
        name="duePreset"
        defaultValue=""
        key={`${activeFollowup.id}-preset-${activeFollowup.dueAt || "none"}`}
        aria-label="Vencimiento"
        title={
          activeFollowup.overdue
            ? `Vencido (${activeFollowup.dueLabel}) · T hoy · M mañana · C sin fecha`
            : activeFollowup.dueLabel
              ? `Vence ${activeFollowup.dueLabel} · T hoy · M mañana · C sin fecha`
              : "Sin fecha · T hoy · M mañana · C limpiar"
        }
        disabled={savingCrmMeta}
        className={cx(
          ctrl,
          "w-[6.5rem]",
          activeFollowup.overdue ? "border-danger text-danger" : "",
        )}
        onChange={(event) => {
          if (!event.currentTarget.value) return;
          event.currentTarget.form?.requestSubmit();
        }}
      >
        <option value="">
          {activeFollowup.dueLabel
            ? activeFollowup.overdue
              ? `Venc. ${activeFollowup.dueLabel}`
              : activeFollowup.dueLabel
            : "Vence…"}
        </option>
        <option value="today">Hoy</option>
        <option value="tomorrow">Mañana</option>
        <option value="plus2">+2 días</option>
        <option value="plus7">+7 días</option>
        <option value="clear">Sin fecha</option>
      </select>
      <input
        type="date"
        name="dueAt"
        defaultValue={activeFollowup.dueAt || ""}
        key={`${activeFollowup.id}-due-${activeFollowup.dueAt || "none"}`}
        aria-label="Fecha exacta"
        title="Fecha exacta de vencimiento"
        disabled={savingCrmMeta}
        className={cx(
          ctrl,
          "w-[7.5rem]",
          activeFollowup.overdue ? "border-danger text-danger" : "",
        )}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      />
    </>
  );
}